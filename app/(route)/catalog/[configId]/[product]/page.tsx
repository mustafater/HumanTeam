import MugDesignConfig from "@/app/(route)/_components/Product/Mug/MugDesignConfig";
import PhoneDesignConfig from "@/app/(route)/_components/Product/PhoneCase/PhoneDesignConfig";
import TshirtDesingConfig from "@/app/(route)/_components/Product/Tshirt/TshirtDesingConfig";
import notFound from '@/app/not-found';
import prisma from '@/lib/prismadb';
import { isValidObjectId } from '@/lib/utils';
import React from 'react'


interface ProductPageProps {
    params: {
        configId: string;
        product: string
    }
}

const ProductPage = async ({ params }: ProductPageProps) => {

    // const configId = params.configId;
    let param = await params;
    const configId = await param.configId;

    if (!isValidObjectId(configId)) {
        return notFound();

    }
    let configrations;
    try {
        configrations = await prisma.configuration.findUnique({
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
    const { imageUrl, width, height } = configrations

    console.log(param.configId)
    if (param.product === "phone") {
        return (
            <PhoneDesignConfig
                configId={configrations.id}
                imageDimensions={{ width, height }}
                imageUrl={imageUrl}
                productType='phoneCase'
            />
        )
    } else if (param.product === "mug") {
        return (
            <MugDesignConfig
                configId={configrations.id}
                imageDimensions={{ width, height }}
                imageUrl={imageUrl}
                productType="mug"
            />
        )
    } else if (param.product === "tshirt") {
        return (
            <TshirtDesingConfig
                configId={configrations.id}
                imageDimensions={{ width, height }}
                imageUrl={imageUrl}
                productType='TshirtColor'
            />
        )
    }
    else {
        return notFound()
    }

}

export default ProductPage




