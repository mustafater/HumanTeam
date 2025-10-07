import PaymentForm from '@/app/(route)/_components/PaymentForm';
import { isValidObjectId } from '@/lib/utils';
import { notFound } from 'next/navigation';
import React from 'react'

interface CheckOutPageProps {
    params: {
        configId: string;
        product: string;
    }
}

const CheckOutPage = async ({ params }: CheckOutPageProps) => {
    let param = await params;
    const configId = await param.configId;

    //const configId = params.configId;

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
        <div className='container mx-auto '>
            <div className='grid grid-cols-3 gap-8'>
                <div className='md:col-span-2  col-span-3'>
                    <div className='border bg-slate-200 p-4 mt-8 rounded-2xl' >
                        <PaymentForm
                            product={param.product}
                            configId={param.configId}
                        />
                    </div>
                </div>
                <div className=' col-span-1'></div>

            </div>
        </div>
    )
}

export default CheckOutPage