
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { z } from 'zod';
import sharp from "sharp";
import prisma from '@/lib/prismadb'




const f = createUploadthing();

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const auth = (req: Request) => ({ id: "fakeId" }); // Fake auth function

// FileRouter for your app, can contain multiple FileRoutes
export const ourFileRouter = {
    // Define as many FileRoutes as you like, each with a unique routeSlug
    imageUploader: f({
        image: {
            /**
             * For full list of options and defaults, see the File Route API reference
             * @see https://docs.uploadthing.com/file-routes#route-config
             */
            maxFileSize: "4MB",
            maxFileCount: 1,
        },
    }).input(z.object({ configId: z.string().optional() }))
        // Set permissions and file types for this FileRoute
        .middleware(async ({ input }) => {

            return { input };
        })
        .onUploadComplete(async ({ metadata, file }) => {
            // This code RUNS ON YOUR SERVER after upload
            const { configId } = metadata.input
            const res = await fetch(file.ufsUrl)
            const buffer = await res.arrayBuffer()
            const imgMetadata = await sharp(buffer).metadata()
            const { height, width } = imgMetadata

            if (!configId) {
                const configration = await prisma.configuration.create({
                    data: {
                        imageUrl: file.ufsUrl,
                        height: height || 400,
                        width: width || 400,
                    }
                })
                return { configId: configration.id }

            } else {
                const updateConfigration = await prisma.configuration.update({
                    where: {
                        id: configId
                    },
                    data: {
                        croppedImageUrl: file.ufsUrl
                    }
                })
                return { configId: updateConfigration.id }


            }


        }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
