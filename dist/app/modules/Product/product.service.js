"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductService = void 0;
const fileUploader_1 = require("../../../helpars/fileUploader");
const prisma_1 = __importDefault(require("../../../shared/prisma"));
const paginationHelpar_1 = require("../../../helpars/paginationHelpar");
const product_constants_1 = require("./product.constants");
const createProduct = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const files = data.files;
    const body = data.body;
    // Validate and initialize the productImages array
    const productImages = [];
    if (files && files.length > 0) {
        // Upload each file to Cloudinary
        for (const file of files) {
            const uploadToCloudinary = yield fileUploader_1.fileUploader.uploadToCloudinary(file);
            if (uploadToCloudinary === null || uploadToCloudinary === void 0 ? void 0 : uploadToCloudinary.secure_url) {
                productImages.push(uploadToCloudinary.secure_url);
            }
        }
    }
    // Create the product in the database
    const product = yield prisma_1.default.product.create({
        data: {
            name: body.name,
            description: body.description,
            price: parseInt(body.price, 10),
            vendor: body.vendor,
            productImages,
        },
    });
    return product;
});
// -------------------------
const getAllProducts = (params, options) => __awaiter(void 0, void 0, void 0, function* () {
    const { page, limit, skip } = paginationHelpar_1.paginationHelper.calculatePagination(options);
    const { searchTerm } = params, filterData = __rest(params, ["searchTerm"]);
    const andCondations = [];
    if (searchTerm) {
        andCondations.push({
            OR: product_constants_1.productSearchableFields.map(field => ({
                [field]: {
                    contains: searchTerm,
                    mode: 'insensitive'
                }
            }))
        });
    }
    ;
    if (Object.keys(filterData).length > 0) {
        andCondations.push({
            AND: Object.keys(filterData).map(key => ({
                [key]: {
                    equals: filterData[key]
                }
            }))
        });
    }
    ;
    const whereCondation = andCondations.length > 0 ? { AND: andCondations } : {};
    const result = yield prisma_1.default.product.findMany({
        where: whereCondation,
        skip,
        take: limit,
        orderBy: options.sortBy && options.sortOrder ? {
            [options.sortBy]: options.sortOrder
        } : {
            createdAt: 'desc'
        },
    });
    const total = yield prisma_1.default.product.count({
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
});
// -------------------------
const getSingleProduct = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const singleProduct = yield prisma_1.default.product.findUniqueOrThrow({
        where: id
    });
    return singleProduct;
});
const deleteFromDB = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const deletedProduct = yield prisma_1.default.product.delete({
        where: {
            id
        }
    });
    return deletedProduct;
});
exports.ProductService = {
    createProduct,
    getAllProducts,
    getSingleProduct,
    deleteFromDB
};
