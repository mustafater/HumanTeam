import React from 'react'
import Image from 'next/image'
import { RouteProps } from '@/constants'
import Link from 'next/link'

import MobileMenuPage from './MobileMenu'
import UserMenuPage from './UserMenu'

const HeaderPage = () => {
    return (
        <div className='h-16 shadow-md bg-white w-full fixed z-50'>
            <div className='container mx-auto flex flex-row items-center justify-between
            p-3'>
                <div className='lg:hidden flex items-center'>
                    <MobileMenuPage />

                </div>
                <div className='hidden  md:flex  lg:flex items-center mr-auto'>
                    <Link href="/">
                        <Image
                            alt='logo'
                            src="/logo.png"
                            width={512}
                            height={120}
                            className='h-10 w-auto '
                        />
                    </Link>


                </div>
                <nav className='hidden lg:flex mr-auto ml-16  space-x-8'>
                    {RouteProps.map((route) => (
                        <Link href={route.href} key={route.id}>
                            {route.title}
                        </Link>
                    ))}

                </nav>
                <UserMenuPage />

            </div>
        </div>
    )
}

export default HeaderPage