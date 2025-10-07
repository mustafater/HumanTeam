import React from 'react'
import Header from './_components/Menu/Header';
import Providers from '@/providers/Providers'
import Footer from './_components/Menu/Footer';
import { Toaster } from "@/components/ui/sonner"

const RoutesLayout = ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {
    return (
        <>
            <Header />
            <div className='min-h-screen pt-16'>
                <Providers>{children}</Providers>
            </div>
            <Toaster />

            <Footer />
        </>
    )
}

export default RoutesLayout