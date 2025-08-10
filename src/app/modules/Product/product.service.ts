import { Prisma, PrismaClient } from "@prisma/client";
import { IFile } from "../../interfaces/file";
import { fileUploader } from "../../../helpars/fileUploader";
import prisma from "../../../shared/prisma";
import { IPaginationOptions } from "../../interfaces/pagination";
import { paginationHelper } from "../../../helpars/paginationHelpar";
import { productSearchableFields } from "./product.constants";



const createProduct = async (data: any) => {

    const files = data.files as IFile[];
    const body = data.body;

    // Validate and initialize the productImages array
    const productImages: string[] = [];

    if (files && files.length > 0) {
        // Upload each file to Cloudinary
        for (const file of files) {
            const uploadToCloudinary = await fileUploader.uploadToCloudinary(file);
            if (uploadToCloudinary?.secure_url) {
                productImages.push(uploadToCloudinary.secure_url);
            }
        }
    }


    // Create the product in the database
    const product = await prisma.product.create({
        data: {
            name: body.name,
            description: body.description,
            price: parseInt(body.price, 10),
            vendor: body.vendor,
            productImages,
        },
    });

    return product;
};



// -------------------------

const getAllProducts = async (params: any, options: IPaginationOptions) => {
    const { page, limit, skip } = paginationHelper.calculatePagination(options);

    const { searchTerm, ...filterData } = params;
    const andCondations: Prisma.ProductWhereInput[] = [];

    if (searchTerm) {
        andCondations.push({
            OR: productSearchableFields.map(field => ({
                [field]: {
                    contains: searchTerm,
                    mode: 'insensitive'
                }
            }))
        });
    };

    if (Object.keys(filterData).length > 0) {
        andCondations.push({
            AND: Object.keys(filterData).map(key => ({
                [key]: {
                    equals: (filterData as any)[key]
                }
            }))
        })
    };



    const whereCondation: Prisma.ProductWhereInput = andCondations.length > 0 ? { AND: andCondations } : {};

    const result = await prisma.product.findMany({
        where: whereCondation,
        skip,
        take: limit,
        orderBy: options.sortBy && options.sortOrder ? {
            [options.sortBy]: options.sortOrder
        } : {
            createdAt: 'desc'
        },


    });

    const total = await prisma.product.count({
        where: whereCondation
    });

    return {
        meta: {
            page,
            limit,
            total
        },
        data: result
    };

};
// -------------------------




const getSingleProduct = async (id: any) => {

    const singleProduct = await prisma.product.findUniqueOrThrow({
        where: id
    })

    return singleProduct;

};


const deleteFromDB = async (id: string) => {
    const deletedProduct = await prisma.product.delete({
        where: {
            id
        }
    });
    return deletedProduct;
};



export const ProductService = {
    createProduct,
    getAllProducts,
    getSingleProduct,
    deleteFromDB
};
