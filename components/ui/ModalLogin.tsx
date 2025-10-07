import {
    AlertDialog,

    AlertDialogCancel,

    AlertDialogContent,

    AlertDialogHeader,

    AlertDialogTitle,

    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface ModalLoginProps {
    redirectUrl?: string
}
import React from 'react'
import { Button } from "./button"
import { User, X } from "lucide-react"
import { SignIn } from "@clerk/nextjs"

const ModalLogin = ({ redirectUrl }: ModalLoginProps) => {
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button> Login <User className='h-4 w-4 ml-2 inline' /></Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="justify-center items-center  w-full flex">
                <AlertDialogHeader hidden>
                    <AlertDialogTitle></AlertDialogTitle>
                </AlertDialogHeader>
                <AlertDialogCancel asChild>
                    <Button variant='link' className="absolute top-2 right-2 p-2">
                        <X className='h-4 w-4 ' />
                    </Button>

                </AlertDialogCancel>
                <SignIn routing="hash" forceRedirectUrl={redirectUrl} />


            </AlertDialogContent>
        </AlertDialog>

    )
}

export default ModalLogin