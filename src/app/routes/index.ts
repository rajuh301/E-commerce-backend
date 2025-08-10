import express from "express"
import { userRouter } from "../modules/User/user.routes";
import { AdminRoutes } from "../modules/Admin/admin.routes";
import { AuthRouter } from "../modules/Auth/aurth.routes";
import { ProductRoutes } from "../modules/Product/product.router";


const router = express.Router();

const moduleRoutes = [
    {
        path: "/user",
        route: userRouter
    },
    {
        path: "/admin",
        route: AdminRoutes
    },
    {
        path: "/auth",
        route: AuthRouter
    },
    {
        path: "/product",
        route: ProductRoutes
    }
];

moduleRoutes.forEach(route => router.use(route.path, route.route));

export default router;