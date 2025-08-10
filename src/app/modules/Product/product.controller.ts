import { NextFunction, Request, Response } from "express";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import { ProductService } from "./product.service";
import pick from "../../../shared/pick";
import { productFielterableFields } from "./product.constants";
import { pagination } from "../Admin/admin.constant";

const createProduct = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await ProductService.createProduct(req);
        res.status(200).json({
            success: true,
            message: "Product Create successfully!",
            data: result
        })
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err?.name || "Something went wrong",
            error: err
        })
    }
});



const getAllProducts = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const filters = pick(req.query, productFielterableFields);
    const options = pick(req.query, pagination)


    const result = await ProductService.getAllProducts(filters, options)


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Product data fetched",
        meta: result.meta,
        data: result.data
    });
});


const getSingleProduct = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const id = req.params

    const result = await ProductService.getSingleProduct(id)


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Product data fetched",
        data: result
    });
});


const deleteFromDB = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id

    const result = await ProductService.deleteFromDB(id)

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Product deleted successfully",
        data: result
    });
})



export const productController = {
    createProduct,
    getAllProducts,
    getSingleProduct,
    deleteFromDB

};