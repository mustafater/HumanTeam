'use client'

import { toast } from 'sonner';
import { TCOLORS, TSHIRT_BASE_PRICE, TSIZE } from './Tshirt'
import { SaveConfigArgs, saveConfig as _saveConfig } from './TshirtAction'
import { useRouter } from 'next/navigation';
import { Fragment, useRef, useState } from 'react';
import Image from 'next/image';

import { useUploadThing } from '@/lib/uploadthing';
import { useMutation } from '@tanstack/react-query';
import { ArrowRight, Check, ChevronsUpDown, } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn, formatPrice } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Field, Radio, RadioGroup } from '@headlessui/react'
import { Label } from '@/components/ui/label';

import clsx from 'clsx';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import HandleComponent from '../HandleComponent';
import { Rnd } from 'react-rnd';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ProductType, TshirtColor, TshirtSize } from '@prisma/client';



interface TshirtDesingConfigProps {
    configId: string;
    imageUrl: string;
    imageDimensions: {
        width: number;
        height: number;
    }
    productType: string;
}

const TshirtDesingConfig = ({ configId, imageDimensions, imageUrl, productType }: TshirtDesingConfigProps) => {

    const router = useRouter()
    const [renderedDimension, setRenderedDimension] = useState({
        width: imageDimensions.width / 4,
        height: imageDimensions.height / 4,
    })


    const [renderedPosition, setRenderedPosition] = useState({
        x: 0,
        y: 0,
    })
    const tshirtCaseRef = useRef<HTMLDivElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    //const inputField = React.useRef() as React.MutableRefObject<HTMLInputElement>;

    const [options, setOptions] = useState<{
        color: (typeof TCOLORS)[number]
        size: (typeof TSIZE)[number]
    }>({
        color: TCOLORS[0],
        size: TSIZE[0],
    })

    const { startUpload } = useUploadThing('imageUploader')

    async function saveConfiguration() {

        const {
            left: caseLeft,
            top: caseTop,
            width,
            height,
        } = tshirtCaseRef.current!.getBoundingClientRect()

        const { left: containerLeft, top: containerTop } =
            containerRef.current!.getBoundingClientRect()
        const leftOffset = caseLeft - containerLeft
        const topOffset = caseTop - containerTop
        const actualX = renderedPosition.x - leftOffset
        const actualY = renderedPosition.y - topOffset
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        const userImage = new window.Image()
        userImage.crossOrigin = 'anonymous'
        userImage.src = imageUrl
        await new Promise((resolve) => (userImage.onload = resolve))
        ctx?.drawImage(
            userImage,
            actualX,
            actualY,
            renderedDimension.width,
            renderedDimension.height
        )

        const cropX = 165;
        const cropY = 355;
        const cropWidth = width - cropX - 165;
        const cropyHeight = height - cropY - 355;
        const croppedCanvas = document.createElement('canvas');
        croppedCanvas.width = cropWidth;
        croppedCanvas.height = cropyHeight
        const croppedCtx = croppedCanvas.getContext('2d');
        croppedCtx?.drawImage(
            canvas,
            cropX,
            cropY,
            cropWidth,
            cropyHeight,
            0,
            0,
            cropWidth,
            cropyHeight

        )


        const base64 = croppedCanvas.toDataURL()
        const base64Data = base64.split(',')[1]
        const blob = base64ToBlob(base64Data, 'image/png')

        const file = new File([blob], 'filename.png', { type: 'image/png' })
        await startUpload([file], { configId } as undefined)



    }
    function base64ToBlob(base64: string, mimeType: string) {
        const byteCharacters = atob(base64)
        const byteNumbers = new Array(byteCharacters.length)
        for (let i = 0; i < byteNumbers.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i)
        }
        const byteArray = new Uint8Array(byteNumbers)
        return new Blob([byteArray], { type: mimeType })
    }

    console.log(productType)

    const { mutate: saveConfig, isPending } = useMutation({

        mutationKey: ['save-config'],
        mutationFn: async (args: SaveConfigArgs) => {
            try {
                await Promise.all([saveConfiguration(), _saveConfig(args)]);
            } catch (error) {
                console.error('Mutation error:', error);
                throw error;
            }

        },
        onError: (error) => {
            console.error('Mutation onError:', error);
            toast.error("Something went wrong ", {

                description: 'There was an error on our end. Please tyr again',

            });
        },
        onSuccess: () => {
            console.log('Mutation onSuccesss')
            router.push(`/catalog/${configId}/tshirt/preview`)
        }

    });
    return (
        <div className='container mx-auto'>
            <div className=' relative mt-20 grid  grid-cols-1 lg:grid-cols-3 mb-20 pb-20'>
                <div className='col-span-2 relative h-[600px] overflow-hidden
                    w-full max-w-5xl flex items-center justify-center rounded-lg border-2 border-dashed bg-slate-100
                    border-gray-300 p-12 text-center '>
                    <div className='relative w-8/12 z-20 border-white bg-opacity-50 pointer-events-none aspect-[770/1600] '>
                        <AspectRatio
                            ref={tshirtCaseRef}

                            className='aspect-[770/1600]
                             pointer-events-none z-20 relative'>
                            ratio={770 / 1600}
                            <Image
                                alt=''
                                fill
                                src={options.color.timage}
                                className='pointer-events-none z-20 select-none '
                            />

                        </AspectRatio>


                    </div>
                    <div
                        ref={containerRef}

                        className='absolute border-4  border-white border-opacity-60  mx-auto z-20 w-48 h-96 aspect-[770-1600] overflow-hidden'
                    >
                        <Rnd
                            default={{
                                x: 0,
                                y: 0,
                                height: imageDimensions.height / 4,
                                width: imageDimensions.width / 4,
                            }}
                            onResizeStop={(e, direction, ref, delta, { x, y }) => {
                                setRenderedDimension({
                                    height: parseInt(ref.style.height.slice(0, -2)),
                                    width: parseInt(ref.style.width.slice(0, -2)),
                                })
                                setRenderedPosition({ x, y })
                            }}
                            onDragStop={(e, data) => {
                                const { x, y } = data
                                setRenderedPosition({ x, y })
                            }}
                            className='absolute z-30 border-[1px] border-primary'
                            lockAspectRatio
                            resizeHandleComponent={{
                                bottomRight: <HandleComponent />,
                                bottomLeft: <HandleComponent />,
                                topLeft: <HandleComponent />,
                                topRight: <HandleComponent />,
                            }}

                        >
                            <div className='relative w-full h-full z-50'>
                                <Image
                                    src={imageUrl}
                                    fill
                                    alt='your image'
                                    className='pointer-events-none'
                                    style={{
                                        clipPath: 'inset(0% round 0px)'
                                    }}
                                />

                            </div>

                        </Rnd>
                    </div>


                </div>
                {/**col span1 */}
                <div className='col-span-1 h-[600px] relative flex flex-col bg-white'>
                    <ScrollArea className='relative flex-1 overflow-auto'>
                        <div className='px-8 pb-12 pt-8'>
                            <h2 className='font-semibold text-2xl'>Customize your case</h2>

                            <div className=' flex flex-col gap-6'>
                                <RadioGroup
                                    value={options.color}
                                    onChange={(val) => {
                                        setOptions((prev) => ({
                                            ...prev,
                                            color: val
                                        }))
                                    }}
                                >
                                    <Label>Color :{options.color.label}</Label>
                                    <div className=' flex flex-row  mt-4 space-x-3'>

                                        {TCOLORS.map((color) => (
                                            <Field key={color.label}>
                                                <Radio as={Fragment} value={color}>
                                                    {({ checked, disabled }) => (
                                                        <span
                                                            className={clsx(
                                                                'relative flex -m-0.5 cursor-pointer items-center justify-center rounded-full border-2 p-0.5',
                                                                {
                                                                    [`${color.twborder}`]: checked || disabled
                                                                }
                                                            )}
                                                        >
                                                            <span className={cn(
                                                                `${color.tw}`,
                                                                "h-8 w-8 rounded-full border border-black border-opacity-10"
                                                            )} />
                                                        </span>
                                                    )}

                                                </Radio>
                                            </Field>
                                        ))}
                                    </div>
                                </RadioGroup>





                            </div>

                            <div className='relative flex flex-col gap-3 w-full py-4'>
                                <Label >Model</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant='outline'
                                            role='combobox'
                                            className='w-full justify-between'

                                        >
                                            {options.size.label}
                                            <ChevronsUpDown className='ml-2 h-4 w-4  shrink-0 opacity-50' />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {TSIZE.map((size) => (
                                            <DropdownMenuItem
                                                onClick={() => {
                                                    setOptions((prev) => ({
                                                        ...prev, size
                                                    }))
                                                }}
                                                key={size.label}
                                                className={cn(
                                                    "flex text-sm  w-[250px] py-6 sm:w-[570px] md:w-[700px] lg:w-[270px] xl:w-[354px] gap-1 items-center",
                                                    {
                                                        'bg-zinc-200': size.label === options.size.label
                                                    }

                                                )}>

                                                <Check
                                                    className={cn(
                                                        'mr-2 h-4 w-4',
                                                        size.label === options.size.label ? 'opacity-100' : 'opacity-0'
                                                    )}
                                                />
                                                {size.label}
                                            </DropdownMenuItem>
                                        ))}


                                    </DropdownMenuContent>
                                </DropdownMenu>


                            </div>




                        </div>

                    </ScrollArea>

                    <div className='w-full px-8 h-16 bg-white'>
                        <div className=' h-px w-full bg-zinc-200'></div>
                        <div className='h-full w-full flex justify-end items-center'>
                            <div className="w-full flex gap-6 items-center">
                                <p className='font-semibold'>
                                    {formatPrice(
                                        (TSHIRT_BASE_PRICE))

                                    }
                                </p>

                                <Button
                                    disabled={isPending}

                                    size="sm"
                                    className='w-full'
                                    onClick={() =>
                                        saveConfig({
                                            configId,
                                            basePrice: TSHIRT_BASE_PRICE,
                                            size: options.size.value as TshirtSize,
                                            totalPrice: TSHIRT_BASE_PRICE,
                                            type: productType as ProductType,
                                            tshirtColor: options.color.value as TshirtColor

                                        })
                                    }

                                >
                                    Contunie
                                    <ArrowRight className='h-4 w-4 ml-1 inline' />

                                </Button>
                            </div>
                        </div>
                    </div>

                </div >

            </div>
        </div>
    )
}

export default TshirtDesingConfig