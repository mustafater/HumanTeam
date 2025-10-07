import { services } from '@/constants'
import React from 'react'
import Image from 'next/image'

const ServicePage = () => {
    return (
        <div className='bg-mycolor-200 py-32 relative'>

            <Image
                alt=''
                width={2000}
                height={2000}
                src="/vaves/2.png"
                className='absolute top-0 lg:-top-10 justify-center items-center sm:right-1 md:left-[10px] lg:left-[25px] xl:left-[35px] '
            />

            <div className='mx-auto container'>
                <div className='flex flex-col md:flex-row justify-between '>
                    {services.map((service) => (
                        <div key={service.id} className='flex flex-col justify-center items-center space-y-4 '>
                            <Image
                                alt=''
                                src={service.image}
                                width={500}
                                height={500}
                                className='w-40 h-40'
                            />
                            <h2 className='font-semibold text-3xl'>{service.title}</h2>
                            <p className='mx-6'>{service.description}</p>

                        </div>
                    ))}

                </div>


            </div>
        </div >
    )
}

export default ServicePage