import express, { NextFunction, Request, Response } from "express";
import validateRequest from "../../middleWares/validateRequest";

import auth from "../../middleWares/auth";
import { UserRole } from "@prisma/client";
import { productController } from "./product.controller";
import { fileUploader } from "../../../helpars/fileUploader";
import { ProductValidation } from "./product.validation";

const router = express.Router();


router.post("/",
    auth(UserRole.VENDOR), 
    fileUploader.upload.array("files", 10),

    (req: Request, res: Response, next: NextFunction) => {
        req.body = ProductValidation.createProduct.parse(JSON.parse(req.body.data))
        return productController.createProduct(req, res, next)
    }
);


router.get("/",  productController.getAllProducts);
router.get("/:id",  productController.getSingleProduct);

// router.patch("/:id", auth(UserRole.VENDOR), validateRequest(adminValidationsSchemas.update), AdminController.updateIntoDB);
router.delete("/:id", auth(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.VENDOR), productController.deleteFromDB);
// router.delete("/soft/:id", auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),  AdminController.softDeleteFromDB);



export const ProductRoutes = router;