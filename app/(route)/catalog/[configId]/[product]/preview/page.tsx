import MugPreview from '@/app/(route)/_components/Product/Mug/MugPreview';
import PhonePreviewPage from '@/app/(route)/_components/Product/PhoneCase/PhonePreview';
import TshirtPreview from '@/app/(route)/_components/Product/Tshirt/TshirtPreview';
import prisma from '@/lib/prismadb';
import { isValidObjectId } from '@/lib/utils';
import { configuration } from '@prisma/client';
import { notFound } from 'next/navigation';
import React from 'react'


interface PreviewPageProps {
    params: {
        configId: string;
        product: string;
    }
}


const PreviewPage = async ({ params }: PreviewPageProps) => {
    let param = await params;
    const configId = await param.configId;
    // const configId = params.configId;

    if (!isValidObjectId(configId)) {
        return notFound();
    }

    const configrations = await prisma.configuration.findUnique({
        where: {
            id: configId
        }
    })


    if (param.product === "phone") {
        return (
            <PhonePreviewPage configurations={configrations as configuration} />
        )
    } else if (param.product === "tshirt") {
        return (
            <div>
                <TshirtPreview configurations={configrations as configuration} />
            </div>
        )
    } else if (param.product == "mug") {
        return (
            <div>
                <MugPreview configurations={configrations as configuration} />
            </div>

        )
    }
    else {
        return notFound()


    }


}

export default PreviewPage




