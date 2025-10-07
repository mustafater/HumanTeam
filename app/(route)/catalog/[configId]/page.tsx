"use client"
import { products } from '@/constants';
import prisma from '@/lib/prismadb';
import { isValidObjectId } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React, { use } from 'react'
import { string } from 'zod';

interface CatalogPageProps {
    params: {
        configId: string;
    }
}

const ConfigPage = async ({ params }: CatalogPageProps) => {
    let param = await params;
    const configId = await param.configId;

    if (!isValidObjectId(configId)) {
        return notFound();

    }
    try {
        const configrations = await prisma.configuration.findUnique({
            where: {
                id: configId
            }
        })

        if (!configrations) {
            return notFound();
        }
    } catch (err) {
        console.log(err)
        return notFound()
    }


    return (
        <div className='container mx-auto'>
            <div className='relative  h-[800px] md:h-[500px] flex-1 my-16 rounded-xl bg-gray-900/5 p-2  lg:rounded-2xl flex justify-center flex-col items-center'>
                <div className='flex flex-col md:flex-row gap-8'>
                    {products.map((product) => (
                        <Link href={`/catalog/${param.configId}/${product.href}`} key={product.id}
                            className='flex flex-col  gap-4 group'>
                            <Image
                                alt={product.title}
                                src={product.image}
                                width={500}
                                height={500}
                                className=' w-36 h-auto brightness-50  rounded-xl  group-hover:brightness-100 transition duration-100'
                            />
                            <div>
                                <p className='text-center font-semibold'> {product.title}</p>
                            </div>
                        </Link>
                    ))}

                </div>

            </div>


        </div>
    )
}

export default ConfigPage