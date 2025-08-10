import exporee from "express"
import { AuthController } from "./auth.controller";
import auth from "../../middleWares/auth";
import { UserRole } from "@prisma/client";

const router = exporee.Router();

router.post("/login", AuthController.loginUser)
router.post("/refresh-token", AuthController.refreshToken)

router.post("/change-password", auth(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.VENDOR, UserRole.CUSTOMER), AuthController.changePassword);


router.post("/forgot-password", AuthController.forgotPassword)

router.post("/reset-password", AuthController.resetPassword)

export const AuthRouter = router;