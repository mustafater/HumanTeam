'use server'

import prisma from "@/lib/prismadb"
import { CaseColor, CaseFinish, CaseMaterial, PhoneModel, ProductType } from "@prisma/client"


export type SaveConfigArg = {
    casecolor: CaseColor
    casefinish: CaseFinish
    casematerial: CaseMaterial
    casemodel: PhoneModel
    configId: string
    type: ProductType
    basePrice: number
    totalPrice: number
}

export async function saveConfig({ casecolor, casefinish, casematerial,
    casemodel, configId, type, basePrice, totalPrice
}: SaveConfigArg) {
    await prisma.configuration.update({
        where: { id: configId },
        data: { casecolor, casefinish, casematerial, casemodel, type, basePrice, totalPrice }
    })

}