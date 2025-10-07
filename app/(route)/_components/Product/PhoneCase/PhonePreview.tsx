'use client'
import PhoneDesign from '@/components/PhoneDesign'
import { cn, formatPrice } from '@/lib/utils'
import { configuration } from '@prisma/client'
import React, { useEffect, useState } from 'react'
import { COLORS } from './PhoneCase'
import { Button } from '@/components/ui/button'
import { useUser } from '@clerk/nextjs'
import { ArrowRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import ModalLogin from '@/components/ui/ModalLogin'
import Confetti from 'react-dom-confetti';


interface PhonePreviewProps {
    configurations: configuration
}

const PhonePreviewPage = ({ configurations }: PhonePreviewProps) => {
    // @ts-ignore: Object is possibly 'null';
    const { casecolor, id, basePrice, totalPrice } = configurations
    let bbasePrice = 0;
    let btotalPrice = 0;
    if (basePrice == null || totalPrice == null) {
        bbasePrice = 0;
        btotalPrice = 0;
    } else {
        bbasePrice = basePrice;
        btotalPrice = btotalPrice;


    }

    const tw = COLORS.find((supportedcolor) => supportedcolor.value === casecolor)?.tw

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
                <div className='md:col-span-3'>
                    <PhoneDesign
                        className={cn(`${tw}`, " max-w-[200px] rounded-[28px] md:max-w-full md:rounded-[24px] lg:rounded-[38px] xl:rounded-[52px]")}
                        imgSrc={configurations.croppedImageUrl as string} />
                </div>
                <div className='md:col-span-9'>
                    <div className='grid grid-col-1 md:grid-cols-2 border-b gap-7 py-6 gap-y-4'>
                        <div>
                            <p className='font-semibold text-xl '>Features</p>
                            <ol className='mt-3 text-zinc-700 list-disc list-inside'>
                                <li>Supports wireless charging</li>
                                <li>Shock-absorbing TPU materila</li>
                                <li>Eco-friendşy packaging</li>
                                <li>5-year print warranty </li>

                            </ol>

                        </div>
                        <div>
                            <p className='font-semibold text-xl  text-zinc-950'>Materials</p>
                            <ol className='mt-3 text-zinc-700 list-disc list-inside'>
                                <li>Durable, high-quality material</li>
                                <li>Resistant to scrathches and fingerprints</li>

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
                            <ModalLogin redirectUrl={`/catalog/${id}/phone/preview`}></ModalLogin>

                        ) : (
                            <Button
                                disabled={!isSignedIn}
                                onClick={() => router.push(`/catalog/${id}/phone/checkout`)}>
                                Checkout <ArrowRight className='h-4 w-5-4 ml-2 inline' />
                            </Button>
                        )}


                    </div>
                </div>



            </div>
        </>
    )
}

export default PhonePreviewPage