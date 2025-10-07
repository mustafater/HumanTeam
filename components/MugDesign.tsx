import { cn } from '@/lib/utils';
import Image from 'next/image';
import React, { HTMLAttributes } from 'react'

interface MugDesignProps extends HTMLAttributes<HTMLDivElement> {
    imgSrc: string;
    src: string

}

const MugDesign = ({ imgSrc, className, src, ...props }: MugDesignProps) => {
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
                src={src}
                width={896}
                height={1831}
                className='z-50 select-none pointer-events-none'

            />
            <div className='absolute z-10 inset-0 flex  justify-center items-center -left-28'>
                <Image
                    alt=''
                    width={367}
                    height={385}
                    src={imgSrc}
                    className='object-cover'
                />

            </div>
        </div>
    )
}

export default MugDesign