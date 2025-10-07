
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'
import { currentUser } from '@clerk/nextjs/server'
import { UserButton } from '@clerk/nextjs'

const UserMenuPage = async () => {

    const user = await currentUser()
    return (
        <div>
            {user ? (<div className='flex flex-row items-center justify-center gap-3'>
                <Link href="/">
                    <Button variant={'outline'}>Dashboard</Button>
                </Link >
                <UserButton /></div>) : (<div className='space-x-4 '>
                    <Link href="/sign-in">
                        <Button variant={'outline'}>Login</Button>
                    </Link >
                    <Link href="/sign-up">
                        <Button variant={'mycolor'}>Sign Up</Button>
                    </Link>
                </div >)}

        </div >
    )
}

export default UserMenuPage