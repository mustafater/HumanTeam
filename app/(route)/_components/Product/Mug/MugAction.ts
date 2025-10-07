"use server"
import prisma from "@/lib/prismadb"
import { MugColor, ProductType } from "@prisma/client"

export type SaveConfigArgss = {
    mugColor: MugColor

    configId: string
    type: ProductType
    basePrice: number
    totalPrice: number
}

export async function saveConfig({ mugColor,
    configId, type, basePrice, totalPrice
}: SaveConfigArgss) {
    try {
        await prisma.configuration.update({
            where: { id: configId },
            data: { mugColor, type, basePrice, totalPrice }
        })

    } catch (err) {
        console.log(err)
    }


}