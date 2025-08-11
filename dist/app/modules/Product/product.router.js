"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductRoutes = void 0;
const express_1 = __importDefault(require("express"));
const auth_1 = __importDefault(require("../../middleWares/auth"));
const client_1 = require("@prisma/client");
const product_controller_1 = require("./product.controller");
const fileUploader_1 = require("../../../helpars/fileUploader");
const product_validation_1 = require("./product.validation");
const router = express_1.default.Router();
router.post("/", (0, auth_1.default)(client_1.UserRole.VENDOR), fileUploader_1.fileUploader.upload.array("files", 10), (req, res, next) => {
    req.body = product_validation_1.ProductValidation.createProduct.parse(JSON.parse(req.body.data));
    return product_controller_1.productController.createProduct(req, res, next);
});
router.get("/", product_controller_1.productController.getAllProducts);
router.get("/:id", product_controller_1.productController.getSingleProduct);
// router.patch("/:id", auth(UserRole.VENDOR), validateRequest(adminValidationsSchemas.update), AdminController.updateIntoDB);
router.delete("/:id", (0, auth_1.default)(client_1.UserRole.SUPER_ADMIN, client_1.UserRole.ADMIN, client_1.UserRole.VENDOR), product_controller_1.productController.deleteFromDB);
// router.delete("/soft/:id", auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),  AdminController.softDeleteFromDB);
exports.ProductRoutes = router;
