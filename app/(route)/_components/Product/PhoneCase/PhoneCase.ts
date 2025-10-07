export const PHONE_PRICES = {
    material: {
        silicone: 2.13,
        polycarbonate: 6.00,

    },
    finish: {
        smooth: 1.23,
        textured: 4.00,
    },
} as const

export const PHONE_BASE_PRICE = 5.00

export type CaseColor = { label: string; value: string, tw: string, twborder: string }

export const COLORS: CaseColor[] = [
    { label: 'Black', value: 'black', tw: 'bg-zinc-900', twborder: "border-zinc-900" },
    { label: 'Blue', value: 'blue', tw: 'bg-blue-900', twborder: "border-blue-900" },
    { label: 'Rose', value: 'rose', tw: 'bg-rose-900', twborder: "border-rose-900" },
    { label: 'Yellow', value: 'yellow', tw: 'bg-yellow-400', twborder: "border-yellow-400" },

]

type Model = { label: string; value: string; }

export const MODELS: Model[] = [
    { label: 'iPhone X', value: 'iphonex' },
    { label: 'iPhone 12', value: 'iphone11' },
    { label: 'iPhone 13', value: 'iphone12' },
    { label: 'iPhone 14', value: 'iphone13' },
    { label: 'iPhone 15', value: 'iphone14' },
    { label: 'iPhone 16', value: 'iphone15' },

]

export type Option = {
    name: string;
    label: string;
    value: string;
    description?: string;
    price: number;
}

export type Group = {
    name: string;
    options: Option[];
}

export const MATERIALS: Option[] = [


    {
        name: "MATERIAL",
        label: 'Silicone',
        value: 'silicone',
        description: undefined,
        price: PHONE_PRICES.material.polycarbonate,
    },
    {
        name: "MATERIAL",
        label: ' Soft Polycarbonate',
        value: 'polycarbonate',
        description: 'Scratch-resistant caoting',
        price: PHONE_PRICES.material.silicone,
    },
]

export const FINISHES: Option[] = [


    {
        name: "finish",
        label: 'Smooth Finish',
        value: 'smooth',
        description: undefined,
        price: PHONE_PRICES.finish.smooth,
    },
    {
        name: "finish",
        label: 'Textured Finish',
        value: 'textured',
        description: 'Soft grippy texture',
        price: PHONE_PRICES.finish.textured,
    },

] 