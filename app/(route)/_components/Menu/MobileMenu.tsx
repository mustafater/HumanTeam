import React from 'react'
import {
    Sheet,
    SheetContent,

    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { MenuIcon } from 'lucide-react'
import { RouteProps } from '@/constants'
import Link from 'next/link'

const MobileMenuPage = () => {
    return (
        <div className='lg:hidden flex '>
            <Sheet >
                <SheetTrigger><MenuIcon /></SheetTrigger>
                <SheetContent side={'left'} >
                    <SheetHeader className='justify-center items-center'>
                        <SheetTitle>Welcome</SheetTitle>

                    </SheetHeader>
                    <div className='flex flex-col mt-8 space-y-7 justify-center items-center'>
                        {RouteProps.map((route) => (
                            <Link href={route.href} key={route.id}>
                                {route.title}
                            </Link>
                        ))}

                    </div>

                </SheetContent>
            </Sheet>
        </div>
    )
}

export default MobileMenuPage