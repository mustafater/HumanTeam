"use client"
import { configuration } from '@prisma/client'
import React, { useEffect, useState } from 'react'

import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import Confetti from 'react-dom-confetti';

import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import ModalLogin from '@/components/ui/ModalLogin'
import { MCOLORS } from './Mug'
import MugDesign from '@/components/MugDesign'




interface MugPreviewProps {
    configurations: configuration
}


const MugPreview = ({ configurations }: MugPreviewProps) => {

    const { id, mugColor, basePrice, totalPrice } = configurations



    const color = MCOLORS.find((supportedcolor) => supportedcolor.value === mugColor)?.timage

    const { isSignedIn, user } = useUser();

    const router = useRouter();

    const [showConfetti, setShowConfetti] = useState<boolean>(false);

    useEffect(() => setShowConfetti(true), [])




    return (
        <>
            <div className='pointer-events-none select-none absolute inset-0 overflow-hidden
                   flex justify-center '>
                <Confetti active={showConfetti}
                    config={{ elementCount: 600, spread: 150 }} />

            </div>

            <div className='container mt-20 flex flex-col
        items-center md:grid text-sm mx-auto md:grid-cols-12 md:gap-8'>
                <div className='md:col-span-5'>
                    <MugDesign
                        src={color as string}
                        imgSrc={configurations.croppedImageUrl as string} />
                </div>
                <div className='md:col-span-7'>
                    <div className='grid grid-col-1 md:grid-cols-2 border-b gap-7 py-6 gap-y-4'>
                        <div>
                            <p className='font-semibold text-xl '>Features</p>
                            <ol className='mt-3 text-zinc-700 list-disc list-inside'>
                                <li>High-quality, breathable fabric</li>
                                <li>Stretchable for maximum comfort</li>
                                <li>Long-lasting, durable print</li>
                                <li>Eco-friendlty production process </li>

                            </ol>

                        </div>
                        <div>
                            <p className='font-semibold text-xl  text-zinc-950'>Materials</p>
                            <ol className='mt-3 text-zinc-700 list-disc list-inside'>
                                <li>100% cotton</li>
                                <li>Skin-friendly and hypoallergenic</li>

                            </ol>
                        </div>

                    </div>
                    <div className='mt-8'>
                        <div className='bg-gray-200 p-5 rounded-lg'>

                            <div className='flow-root text-sm gap-y-4'>

                                <div className='flex items-center justify-between py-1 mt-2'>
                                    <p className='text-gray-700'>Base Price</p>
                                    <p className='font-semibold text-gray-900'>
                                        {formatPrice(basePrice)}
                                    </p>
                                </div>

                                <div className='flex items-center justify-between py-1 mt-2'>
                                    <p className='text-gray-700'>Material Textured Finish</p>
                                    <p className='font-semibold text-gray-900'>
                                        {formatPrice(totalPrice - basePrice)}
                                    </p>
                                </div>
                                <div className='my-2 h-px bg-gray-400'></div>

                                <div className='flex items-center justify-between py-1 mt-2'>
                                    <p className='text-gray-700'>Order Total</p>
                                    <p className='font-semibold text-gray-900'>
                                        {formatPrice(totalPrice)}
                                    </p>
                                </div>

                            </div>
                        </div>

                    </div>

                    <div className='mt-8 flex justify-end pb-12 space-x-4'>
                        {!isSignedIn && !user ? (
                            <ModalLogin redirectUrl={`/catalog/${id}/mug/preview`}></ModalLogin>

                        ) : (
                            <Button
                                disabled={!isSignedIn}
                                onClick={() => router.push(`/catalog/${id}/mug/checkout`)}>
                                Checkout <ArrowRight className='h-4 w-5-4 ml-2 inline' />
                            </Button>
                        )}


                    </div>
                </div>



            </div>
        </>
    )
}

export default MugPreview