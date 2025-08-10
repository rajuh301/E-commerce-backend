import { NextFunction, Request, RequestHandler, Response } from "express";
import { AdminService } from "./admin.service";
import pick from "../../../shared/pick";
import { adminFilterableFields, pagination, } from "./admin.constant";
import sendResponse from "../../../shared/sendResponse";
import catchAsync from "../../../shared/catchAsync";



const getAllFromDB: RequestHandler = catchAsync(async (req: Request, res: Response) => {

    const filters = pick(req.query, adminFilterableFields);
    const options = pick(req.query, pagination)


    const result = await AdminService.getAllFromDB(filters, options)


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Admin data fetched",
        meta: result.meta,
        data: result.data
    });


})



const getByIdFromDB = catchAsync(async (req: Request, res: Response) => {

    const { id } = req.params;

    const result = await AdminService.getByIdFromDB(id);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Admin data fetched by id",
        data: result
    });


})


const updateIntoDB = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const data = req.body;

    const result = await AdminService.updateIntoDB(id, data);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Admin data updated",
        data: result
    })

});


const deleteFromDB = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;

    const result = await AdminService.deleteFromDB(id);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Delete from DB",
        data: result
    })

});


const softDeleteFromDB = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;

    const result = await AdminService.softDeleteFromDB(id);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Delete from DB",
        data: result
    })
});

export const AdminController = {
    getAllFromDB,
    getByIdFromDB,
    updateIntoDB,
    deleteFromDB,
    softDeleteFromDB
}