import { cn } from '@/lib/utils';
import Image from 'next/image';
import React, { HTMLAttributes } from 'react'

interface PhoneDesing extends HTMLAttributes<HTMLDivElement> {
    imgSrc: string;

}

const PhoneDesign = ({ imgSrc, className, ...props }: PhoneDesing) => {
    return (
        <div
            className={cn(
                'relative pointer-events-none z-50 overflow-hidden ',
                className
            )}
            {...props}
        >

            <Image
                alt=''
                src="/phone-template.png"
                width={896}
                height={1831}
                className='z-50 select-none pointer-events-none'

            />
            <div className='absolute -z-10 inset-0'>
                <Image
                    alt=''
                    width={896}
                    height={1831}
                    src={imgSrc}
                    className='object-cover min-w-full min-h-full'
                />

            </div>
        </div>
    )
}

export default PhoneDesign