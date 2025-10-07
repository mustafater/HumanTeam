"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, useWatch } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

import React, { useState } from 'react'
import { Field, Radio, RadioGroup } from "@headlessui/react"
import Image from 'next/image'


interface PaymentFormProps {

    configId: string;
    product: string;

}

const paymentSchema = z.object({
    name: z.string().min(2, {
        message: "Name must be at least 2 characters",
    }),
    street: z.string().min(2, {
        message: "Street must be at least 2 characters",
    }),
    city: z.string().min(2, {
        message: "City must be at least 2 characters.",
    }),
    postalCode: z.string().min(2, {
        message: "Postal code must be at least 2 charcters.",
    }),
    country: z.string().min(2, {
        message: "Country must be at least 2 characters."
    }),
    state: z.string().min(2, {
        message: "State must be at least 2 characters.",
    }),
    phoneNumber: z.string().min(2, {
        message: "Phone number must be at least 2 characters."
    }),
    paymentMethod: z.string().min(1, {
        message: "Payment method is required",

    }),
    cardNumber: z.string().optional(),
    expiryDate: z.string().optional(),
    cvv: z.string().nonoptional(),

}).refine((data) => {
    if (data.paymentMethod === "iyzico") {
        return !!data.cardNumber && !!data.expiryDate && !!data.cvv;
    }
    return true;
}, {
    path: ["cardNumber"],
    message: "Card details are required when using Iyzico.",
});

const PaymentForm = ({ configId, product }: PaymentFormProps) => {
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("stripe");
    const paymentMethods = [
        { label: "Stripe", value: "stripe", imgSrc: "/stripe.jpg" },
        { labe: "Iyzico", value: "iyzico", imgSrc: "/iyzico.jpg" }
    ]

    const form = useForm<z.infer<typeof paymentSchema>>({
        resolver: zodResolver(paymentSchema),
        defaultValues: {
            name: "serkan",
            street: "töphane",
            city: "Bürsa",
            postalCode: "16400",
            country: "Türkiye",
            state: "Yildirim",
            phoneNumber: "0541112536",
            paymentMethod: "stripe",
            cardNumber: "5526080000000006",
            expiryDate: "11/29",
            cvv: "454",
        },
    })

    const watchPaymentMethod = useWatch({
        control: form.control,
        name: "paymentMethod"
    })
    // 2. Define a submit handler.
    function onSubmit(values: z.infer<typeof paymentSchema>) {
        // Do something with the form values.
        // ✅ This will be type-safe and validated.
        console.log(values)
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl className="bg-white">
                                <Input placeholder="Enter your name" {...field} />
                            </FormControl>

                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="grid grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="street"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Street</FormLabel>
                                <FormControl className="bg-white">
                                    <Input placeholder="Enter your Street" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>City</FormLabel>
                                <FormControl className="bg-white">
                                    <Input placeholder="Enter your City" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />

                </div>
                <div className="grid grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="postalCode"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>PostalCode</FormLabel>
                                <FormControl className="bg-white">
                                    <Input placeholder="Enter your PostalCode" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Country</FormLabel>
                                <FormControl className="bg-white">
                                    <Input placeholder="Enter your Country" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />

                </div>
                <FormField
                    control={form.control}
                    name="state"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>State</FormLabel>
                            <FormControl className="bg-white">
                                <Input placeholder="Enter your State" {...field} />
                            </FormControl>

                            <FormMessage />
                        </FormItem>
                    )}
                /> <FormField
                    control={form.control}
                    name="phoneNumber"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl className="bg-white">
                                <Input placeholder="Enter your PhoneNumber" {...field} />
                            </FormControl>

                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Payment  Method</FormLabel>
                            <RadioGroup
                                value={selectedPaymentMethod}
                                onChange={(val) => {
                                    setSelectedPaymentMethod(val)
                                    field.onChange(val)
                                }}
                            >
                                <div className="flex flex-row mt-4 space-x-3">
                                    {paymentMethods.map((method) => (
                                        <Field key={method.value}>
                                            <Radio value={method.value}
                                                className={({ checked, disabled }) =>
                                                    `relative -m-0.5 flex cursor-pointer items-center justify-center border-2 ${checked || disabled ? 'border-mycolor-100' : 'border-gray-200'}`

                                                }
                                            >
                                                <div>
                                                    <Image
                                                        src={method.imgSrc}
                                                        alt=""
                                                        width={150}
                                                        height={100}
                                                    />
                                                </div>

                                            </Radio>

                                        </Field>
                                    ))}

                                </div>

                            </RadioGroup>

                        </FormItem>
                    )}
                />

                {watchPaymentMethod == "iyzico" && (
                    <>
                        <FormField
                            control={form.control}
                            name="cardNumber"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Card Number</FormLabel>
                                    <FormControl className="bg-white">
                                        <Input placeholder="Enter your PhoneNumber" {...field} />
                                    </FormControl>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="expiryDate"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Expiry Date</FormLabel>
                                        <FormControl className="bg-white">
                                            <Input placeholder="Enter your Expiry Date" {...field} />
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="cvv"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Cvv</FormLabel>
                                        <FormControl className="bg-white">
                                            <Input placeholder="Enter your cvv" {...field} />
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                    </>

                )}
                <Button type="submit">Submit</Button>
            </form>
        </Form>
    )
}

export default PaymentForm