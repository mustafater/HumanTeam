'use client'
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { toast } from 'sonner';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { Fragment, useRef, useState } from 'react'
import { Rnd } from 'react-rnd'
import HandleComponent from '../HandleComponent';
import { ScrollArea } from '@/components/ui/scroll-area';

import { Field, Radio, RadioGroup, Label as Delabel } from '@headlessui/react'
import clsx from 'clsx'

import { COLORS, FINISHES, MATERIALS, MODELS, PHONE_BASE_PRICE } from './PhoneCase';

import { cn, formatPrice } from '@/lib/utils';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,

    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from '@/components/ui/button';
import { ArrowRight, Check, ChevronsUpDown } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { saveConfig as _saveConfig, SaveConfigArg } from './PhoneAction'
import { useUploadThing } from '@/lib/uploadthing';
import { useMutation } from '@tanstack/react-query';
import { CaseColor, CaseFinish, CaseMaterial, PhoneModel, ProductType } from '@prisma/client';
import { string } from 'zod';


interface CaseColors {
    label: string; value: string, tw: string, twborder: string
}
interface Model { label: string; value: string; }
interface Option {
    name: string;
    label: string;
    value: string;
    description?: string;
    price: number;
}



interface PhoneDesingConfigProps {
    configId?: string | undefined;
    imageUrl: string;
    imageDimensions: {
        width: number;
        height: number;
    }
    productType: string;
}

const PhoneDesignConfig = ({ configId, imageUrl, imageDimensions, productType }: PhoneDesingConfigProps) => {

    const router = useRouter()
    const [renderedDimension, setRenderedDimension] = useState({
        width: imageDimensions.width / 4,
        height: imageDimensions.height / 4,
    })
    const [renderedPosition, setRenderedPosition] = useState({
        x: 150,
        y: 205,
    })
    const phoneCaseRef = useRef<HTMLDivElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const [options, setOptions] = useState<{
        color: (typeof COLORS)[number]
        model: (typeof MODELS)[number]
        material: (typeof MATERIALS)[number]
        materialName: string
        finish: (typeof FINISHES)[number]
        finishName: string

    }>({
        color: COLORS as unknown as CaseColors,
        model: MODELS as unknown as Model,
        material: MATERIALS[0],
        materialName: MATERIALS[0].name,
        finish: FINISHES[0],
        finishName: FINISHES[0].name,
    })

    const { startUpload } = useUploadThing('imageUploader')

    async function saveConfiguration() {

        const {
            left: caseLeft,
            top: caseTop,
            width,
            height,
        } = phoneCaseRef.current!.getBoundingClientRect()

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
        const base64 = canvas.toDataURL()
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



    const { mutate: saveConfig, isPending } = useMutation({

        mutationKey: ['save-config'],
        mutationFn: async (args: SaveConfigArg) => {
            try {
                await Promise.all([saveConfiguration(), _saveConfig(args)]);
            } catch (error) {
                console.error('Mutation error:', error);
                throw error;
            }

        },
        onError: (error) => {
            console.error('Something went wrong', 'Mutation onError:', error);
            toast.error("Something went wrong ", {

                description: 'There was an error on our end. Please tyr again',

            });
        },
        onSuccess: () => {
            console.log('Mutation onSuccesss')
            router.push(`/catalog/${configId}/phone/preview`)
        }

    });



    return (
        <div className='container mx-auto'>
            <div className=' relative mt-20 grid  grid-cols-1 lg:grid-cols-3 mb-20 pb-20'>
                <div ref={containerRef}
                    className='col-span-2 relative h-[600px] overflow-hidden
                    w-full max-w-4xl flex items-center justify-center rounded-lg border-2 border-dashed
                    border-gray-300 p-12 text-center'

                >
                    <div className=' relative w-60 bg-opacity-50 pointer-events-none aspect-[896/1831] '>
                        <AspectRatio
                            ref={phoneCaseRef}
                            ratio={896 / 1831}
                            className='aspect-[896/1831]
                             pointer-events-none z-50 relative'>
                            <Image
                                alt=''
                                fill
                                src='/phone-template.png'
                                className='pointer-events-none z-50 select-none '
                            />

                        </AspectRatio>
                        <div className='absolute z-40 inset-0 left-[2px] top-px bottom-px right-[2px] rounded-[32px]
                        shadow-[0_0_0_99999px_rgba(229,231,235,0.7)]'>

                        </div>
                        <div className={cn('absolute left-[2px] inset-0  top-px bottom-px right-[2px] rounded-[32px]',
                            `${options.color.tw}`

                        )}>

                        </div>
                    </div>

                    <Rnd
                        default={{
                            x: 150,
                            y: 205,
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
                        className='absolute z-20 border-[3px] border-primary'
                        lockAspectRatio
                        resizeHandleComponent={{
                            bottomRight: <HandleComponent />,
                            bottomLeft: <HandleComponent />,
                            topLeft: <HandleComponent />,
                            topRight: <HandleComponent />,
                        }}

                    >
                        <div className='relative w-full h-full'>
                            <Image
                                src={imageUrl}
                                fill
                                alt='your image'
                                className='pointer-events-none'
                            />

                        </div>

                    </Rnd>

                </div>
                {/**col span1 */}
                <div className='col-span-1 h-[610px] relative flex flex-col bg-white'>
                    <ScrollArea className='relative flex-1 overflow-auto'>
                        <div className=' px-6 pb-10 pt-1'>
                            <h2 className='font-semibold text-2xl'>Customize your case</h2>

                            <div className=' flex flex-col gap-6    '>
                                <RadioGroup
                                    value={options.color}
                                    onChange={(value) => {
                                        setOptions((options) => ({
                                            ...options,
                                            color: value
                                        }))
                                    }}
                                >
                                    <Label className='pt-2'>Color :{options.color.label}</Label>
                                    <div className=' flex flex-row  mt-4 space-x-3'>

                                        {COLORS.map((color) => (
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

                                <div className='relative flex flex-col gap-2 w-full'>
                                    <Label >Model</Label>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant='outline'
                                                role='combobox'
                                                className='w-[250px]  sm:w-[570px] md:w-[700px] lg:w-[270px] xl:w-[354px] justify-between'

                                            >
                                                {options.model.label}
                                                <ChevronsUpDown className='ml-2 h-4 w-4  shrink-0 opacity-50' />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            {MODELS.map((model) => (
                                                <DropdownMenuItem
                                                    onClick={() => {
                                                        setOptions((options) => ({
                                                            ...options,
                                                            model
                                                        }))
                                                    }}
                                                    key={model.label}
                                                    className={cn(
                                                        "flex text-sm  w-[250px]  sm:w-[570px] md:w-[700px] lg:w-[270px] xl:w-[354px] gap-1 items-center",
                                                        {
                                                            'bg-zinc-200': model.label === options.model.label
                                                        }

                                                    )}>

                                                    <Check
                                                        className={cn(
                                                            'mr-2 h-4 w-4',
                                                            model.label === options.model.label ? 'opacity-100' : 'opacity-0'
                                                        )}
                                                    />
                                                    {model.label}
                                                </DropdownMenuItem>
                                            ))}


                                        </DropdownMenuContent>
                                    </DropdownMenu>


                                </div>

                                <div>
                                    <Label> Material</Label>
                                    <div className='mt-1 space-y-1'>

                                        {MATERIALS.map((plan) => (
                                            <RadioGroup
                                                key={plan.value}
                                                aria-label="Server size"
                                                value={options.material}
                                                onChange={() => {
                                                    setOptions((prev) => ({
                                                        ...prev,
                                                        material: plan
                                                    }))
                                                }}

                                            >


                                                <Field className="flex items-center gap-2 py-1" >
                                                    <Radio as={Fragment} value={plan}>
                                                        {({ checked, disabled }) => (
                                                            <Delabel className={cn("relative block xl:w-[354px] w-[250px]  sm:w-[570px] md:w-[700px] lg:w-[270px] bg-white rounded-lg cursor-pointer py-3 shadow-sm border-2  focus:outline-none ring-0 focus:right-0 outline-none sn:flex sm:justify-between",
                                                                {
                                                                    'border-mycolor-100': checked || disabled
                                                                }
                                                            )}>
                                                                <span className='mx-4 font-semibold  text-gray-700'>{plan.label}

                                                                </span>
                                                                {plan.description ? (
                                                                    <Delabel className="text-sm text-gray-600">
                                                                        {plan.description}
                                                                    </Delabel>
                                                                ) : null}



                                                            </Delabel>

                                                        )}

                                                    </Radio>
                                                </Field>

                                            </RadioGroup>
                                        ))}

                                    </div>


                                </div>

                                <div>
                                    <div className='mt-1 space-y-1'>

                                        {FINISHES.map((plan) => (
                                            <RadioGroup
                                                key={plan.value}
                                                aria-label="Server size"
                                                value={options.finish}
                                                onChange={() => {
                                                    setOptions((prev) => ({
                                                        ...prev,
                                                        finish: plan
                                                    }))
                                                }}
                                            >

                                                <Field className="flex items-center gap-2 py-1">
                                                    <Radio as={Fragment} value={plan}>
                                                        {({ checked, disabled }) => (
                                                            <Delabel className={cn("relative block xl:w-[354px] w-[250px]  sm:w-[570px] md:w-[700px] lg:w-[270px] bg-white rounded-lg cursor-pointer py-3 shadow-sm border-2  focus:outline-none ring-0 focus:right-0 outline-none sn:flex sm:justify-between",
                                                                {
                                                                    'border-mycolor-100': checked || disabled
                                                                }
                                                            )}>
                                                                <span className='mx-4 font-semibold  text-gray-700'>{plan.label}

                                                                </span>
                                                                {plan.description ? (
                                                                    <Delabel className="text-sm text-gray-600">
                                                                        {plan.description}
                                                                    </Delabel>
                                                                ) : null}



                                                            </Delabel>

                                                        )}

                                                    </Radio>
                                                </Field>

                                            </RadioGroup>
                                        ))}

                                    </div>

                                </div>

                            </div>
                        </div>

                    </ScrollArea>

                    <div className='w-full px-8 h-16 bg-white'>
                        <div className=' h-px w-full bg-zinc-200'></div>
                        <div className='h-full w-full flex justify-end items-center'>
                            <div className="w-full flex gap-6 items-center">
                                <p className='font-semibold'>
                                    {

                                        formatPrice(
                                            (PHONE_BASE_PRICE + options.material.price + options.finish.price)
                                        )

                                    }
                                </p>

                                <Button
                                    disabled={isPending}

                                    size="sm"
                                    className='w-[270px]'
                                    onClick={() => saveConfig({
                                        configId,
                                        casecolor: options.color.value as CaseColor,
                                        casefinish: options.finish.value as CaseFinish,
                                        casematerial: options.material.value as CaseMaterial,

                                        casemodel: options.model.value as PhoneModel,
                                        type: productType as ProductType,
                                        basePrice: PHONE_BASE_PRICE,
                                        totalPrice: PHONE_BASE_PRICE + options.finish.price + options.material.price

                                    })}
                                >
                                    Contunie
                                    <ArrowRight className='h-4 w-4 ml-1 inline' />

                                </Button>
                            </div>
                        </div>
                    </div>

                </div >


            </div >

        </div >
    )
}

export default PhoneDesignConfig
