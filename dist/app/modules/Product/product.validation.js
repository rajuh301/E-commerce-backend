"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductValidation = void 0;
const zod_1 = require("zod");
const createProduct = zod_1.z.object({
    name: zod_1.z.string({
        required_error: "Product name is required",
    }),
    description: zod_1.z.string({
        required_error: "Description is required",
    }),
    price: zod_1.z.number({
        required_error: "Price is required",
    }),
    vendor: zod_1.z.string({
        required_error: "Vendor is required",
    }),
});
exports.ProductValidation = {
    createProduct,
};
