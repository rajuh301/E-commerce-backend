import { NextFunction, Request, Response } from "express";
import { userService } from "./user.service";
import catchAsync from "../../../shared/catchAsync";
import pick from "../../../shared/pick";
import { userFielterableFields } from "./user.constants";
import { pagination } from "../Admin/admin.constant";
import sendResponse from "../../../shared/sendResponse";
import { IAuthUser } from "../../interfaces/common";

const createAdmin = async (req: Request, res: Response, next: NextFunction) => {


    try {
        const result = await userService.createAdmin(req);
        res.status(200).json({
            success: true,
            message: "Admin Create successfully!",
            data: result
        })
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err?.name || "Something went wrong",
            error: err
        })
    }

};


const createVendor = async (req: Request, res: Response, next: NextFunction) => {


    try {
        const result = await userService.createVendor(req);
        res.status(200).json({
            success: true,
            message: "Vendor Create successfully!",
            data: result
        })
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err?.name || "Something went wrong",
            error: err
        })
    }

};

const createCustomer = async (req: Request, res: Response, next: NextFunction) => {


    try {
        const result = await userService.createCustomer(req);
        res.status(200).json({
            success: true,
            message: "Customer Create successfully!",
            data: result
        })
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err?.name || "Something went wrong",
            error: err
        })
    }

};

const getAllFromDB = catchAsync(async (req: Request, res: Response) => {

    const filters = pick(req.query, userFielterableFields);
    const options = pick(req.query, pagination)


    const result = await userService.getAllFromDB(filters, options)


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "User data fetched",
        meta: result.meta,
        data: result.data
    });


});

const changeProfileStatus = catchAsync(async (req: Request, res: Response) => {

    const { id } = req.params;

    const result = await userService.changeProfileStatus(id, req.body)


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "User profile status changed!",
        data: result
    });


});

const getMyProfile = catchAsync(async (req: Request & { user?: IAuthUser }, res: Response) => {


    const user = req.user;

    const result = await userService.getMyProfile(user as IAuthUser)


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "My profile data fetched!",
        data: result
    });


});

const updateMyProfile = catchAsync(async (req: Request & { user?: IAuthUser }, res: Response) => {


    const user = req.user;

    const result = await userService.updateMyProfile(user as IAuthUser   , req)


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "My profile updated successfully!",
        data: result
    });


});







export const userController = {
    createAdmin,
    createVendor,
    createCustomer,
    getAllFromDB,
    changeProfileStatus,
    getMyProfile,
    updateMyProfile
}