import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'
import { RouteProps } from '@/constants'






const FooterPage = () => {
    return (
        <div className='border-t-2 border-t-mycolor-200'>
            <div className='container mx-auto py-16'>
                <div className='text-center space-y-8'>
                    <h2 className='text-2xl font-semibold'>Have Question About Print?</h2>
                    <p className='font-light'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Accusamus distinctio, ex consectetur veniam accusantium tenetur. Doloribus nihil illo, eum fugit animi velit et amet? Similique perspiciatis eum ea ipsam culpa?</p>
                    <Button variant={'mycolor'}>
                        Help center
                    </Button>
                </div>
            </div>
            <div className='my-8 bg-mycolor-200 p-8'>

                <div className='container flex flex-row mx-auto'>
                    <Link href="/">
                        <Image
                            alt='logo'
                            src="/logo.png"
                            width={512}
                            height={120}
                            className='h-10 w-auto '
                        />
                    </Link>
                    <div className='flex flex-row gap-4 ml-auto'>
                        <Button size="icon" variant={'mycolor'}>
                            <Facebook />
                        </Button>
                        <Button size="icon" variant={'mycolor'}>
                            <Instagram />
                        </Button>
                        <Button size="icon" variant={'mycolor'}>
                            <Linkedin />
                        </Button>
                        <Button size="icon" variant={'mycolor'}>
                            <Twitter />
                        </Button>

                    </div>
                </div>


            </div>
            <div className='text-center mt-8 mb-8 space-x-8'>
                {RouteProps.map((route) => (
                    <Link href={route.href} key={route.id}>
                        {route.title}
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default FooterPage