import { Admin, Customer, Prisma, UserRole, UserStatus, Vendor } from "@prisma/client";
import * as bcrypt from 'bcrypt';
import prisma from "../../../shared/prisma";
import { fileUploader } from "../../../helpars/fileUploader";
import { IFile } from "../../interfaces/file";
import { Request } from "express";
import { IPaginationOptions } from "../../interfaces/pagination";
import { paginationHelper } from "../../../helpars/paginationHelpar";
import { userSearchableFields } from "./user.constants";
import { IAuthUser } from "../../interfaces/common";

const createAdmin = async (req: Request): Promise<Admin> => {
    const file = req.file as IFile;

    if (file) {
        const uploadToCloudinary = await fileUploader.uploadToCloudinary(file)
        req.body.admin.profilePhoto = uploadToCloudinary?.secure_url
    }

    
    const hashedPassword: string = await bcrypt.hash(req.body.password, 12)

    const userData = {
        email: req.body.admin.email,
        password: hashedPassword,
        role: UserRole.ADMIN
    };

    const result = await prisma.$transaction(async (transactionClient) => {
        await transactionClient.user.create({
            data: userData
        });
        

        const createdAdminData = await transactionClient.admin.create({
            data: req.body.admin
        });

        return createdAdminData;
    });

    return result

};

const createVendor = async (req: Request): Promise<Vendor> => {
    const file = req.file as IFile;

    if (file) {
        const uploadToCloudinary = await fileUploader.uploadToCloudinary(file)
        req.body.vendor.profilePhoto = uploadToCloudinary?.secure_url
    }

    const hashedPassword: string = await bcrypt.hash(req.body.password, 12)

    const userData = {
        email: req.body.vendor.email,
        password: hashedPassword,
        role: UserRole.VENDOR
    };

    const result = await prisma.$transaction(async (transactionClient) => {
        await transactionClient.user.create({
            data: userData
        });

        const createdDoctorData = await transactionClient.vendor.create({
            data: req.body.vendor
        });

        return createdDoctorData;
    });

    return result

};

const createCustomer = async (req: Request): Promise<Customer> => {
    const file = req.file as IFile;

    if (file) {
        const uploadToCloudinary = await fileUploader.uploadToCloudinary(file)
        req.body.customer.profilePhoto = uploadToCloudinary?.secure_url
    }

    const hashedPassword: string = await bcrypt.hash(req.body.password, 12)

    const userData = {
        email: req.body.customer.email,
        password: hashedPassword,
        role: UserRole.CUSTOMER
    };

    const result = await prisma.$transaction(async (transactionClient) => {
        await transactionClient.user.create({
            data: userData
        });

        const createdPatientData = await transactionClient.customer.create({
            data: req.body.customer
        });

        return createdPatientData;
    });

    return result

};


const getAllFromDB = async (params: any, options: IPaginationOptions) => {
    const { page, limit, skip } = paginationHelper.calculatePagination(options);

    const { searchTerm, ...filterData } = params;
    const andCondations: Prisma.UserWhereInput[] = [];

    if (searchTerm) {
        andCondations.push({
            OR: userSearchableFields.map(field => ({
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



    const whereCondation: Prisma.UserWhereInput = andCondations.length > 0 ? { AND: andCondations } : {};

    const result = await prisma.user.findMany({
        where: whereCondation,
        skip,
        take: limit,
        orderBy: options.sortBy && options.sortOrder ? {
            [options.sortBy]: options.sortOrder
        } : {
            createdAt: 'desc'
        },
        select: {
            id: true,
            email: true,
            role: true,
            needPasswordChange: true,
            status: true,
            createdAt: true,
            updatedAt: true,
            admin: true,
            vendor: true,
            customer: true
        }

    });

    const total = await prisma.user.count({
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

const changeProfileStatus = async (id: string, status: UserRole) => {

    const userData = await prisma.user.findUniqueOrThrow({
        where: {
            id
        }
    });

    const updateUserStatus = await prisma.user.update({
        where: {
            id
        },

        data: status
    });

    return updateUserStatus

};

const getMyProfile = async (user: IAuthUser) => {

    const userData = await prisma.user.findUniqueOrThrow({
        where: {
            email: user?.email,
            status: UserStatus.ACTIVE
        },

        select: {
            id: true,
            email: true,
            role: true,
            needPasswordChange: true,
            status: true
        }
    });



    let profileInfo;

    if (userData.role === UserRole.SUPER_ADMIN) {
        profileInfo = await prisma.admin.findUnique({
            where: {
                email: userData.email
            }
        })
    }

    else if (userData.role === UserRole.ADMIN) {
        profileInfo = await prisma.admin.findUnique({
            where: {
                email: userData.email
            }
        })
    }

    else if (userData.role === UserRole.VENDOR) {
        profileInfo = await prisma.vendor.findUnique({
            where: {
                email: userData.email
            }
        })
    }

    else if (userData.role === UserRole.CUSTOMER) {
        profileInfo = await prisma.customer.findUnique({
            where: {
                email: userData.email
            }
        })
    }


    return { ...userData, ...profileInfo }
};

const updateMyProfile = async (user: IAuthUser, req: Request) => {
    const userData = await prisma.user.findUniqueOrThrow({
        where: {
            email: user?.email,
            status: UserStatus.ACTIVE
        }
    });


    const file = req.file as IFile;

    if (file) {
        const uploadToCloudinary = await fileUploader.uploadToCloudinary(file)
        req.body.profilePhoto = uploadToCloudinary?.secure_url
    }


    let profileInfo;

    if (userData.role === UserRole.SUPER_ADMIN) {
        profileInfo = await prisma.admin.update({
            where: {
                email: userData.email
            },
            data: req.body
        })
    }

    else if (userData.role === UserRole.ADMIN) {
        profileInfo = await prisma.admin.update({
            where: {
                email: userData.email
            },
            data: req.body
        })
    }

    else if (userData.role === UserRole.VENDOR) {
        profileInfo = await prisma.customer.update({
            where: {
                email: userData.email
            },
            data: req.body
        })
    }

    else if (userData.role === UserRole.CUSTOMER) {
        profileInfo = await prisma.customer.update({
            where: {
                email: userData.email
            },
            data: req.body
        })
    }


    return { ...profileInfo }


};




export const userService = {
    createAdmin,
    createVendor,
    createCustomer,
    getAllFromDB,
    changeProfileStatus,
    getMyProfile,
    updateMyProfile
}