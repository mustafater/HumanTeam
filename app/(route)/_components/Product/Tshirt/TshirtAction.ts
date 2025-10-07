'use server'

import prisma from "@/lib/prismadb"
import { ProductType, TshirtColor, TshirtSize } from "@prisma/client"


export type SaveConfigArgs = {
    tshirtColor: TshirtColor
    size: TshirtSize
    configId: string
    type: ProductType
    basePrice: number
    totalPrice: number
}

export async function saveConfig({ basePrice,
    configId, size, tshirtColor, totalPrice, type }: SaveConfigArgs) {
    await prisma.configuration.update({
        where: { id: configId },
        data: { tshirtColor, size, type, basePrice, totalPrice }
    })
}