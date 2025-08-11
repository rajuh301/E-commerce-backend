"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_routes_1 = require("../modules/User/user.routes");
const admin_routes_1 = require("../modules/Admin/admin.routes");
const aurth_routes_1 = require("../modules/Auth/aurth.routes");
const product_router_1 = require("../modules/Product/product.router");
const router = express_1.default.Router();
const moduleRoutes = [
    {
        path: "/user",
        route: user_routes_1.userRouter
    },
    {
        path: "/admin",
        route: admin_routes_1.AdminRoutes
    },
    {
        path: "/auth",
        route: aurth_routes_1.AuthRouter
    },
    {
        path: "/product",
        route: product_router_1.ProductRoutes
    }
];
moduleRoutes.forEach(route => router.use(route.path, route.route));
exports.default = router;
