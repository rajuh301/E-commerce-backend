"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerRoutes = void 0;
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
// router.get("/", auth(UserRole.SUPER_ADMIN, UserRole.ADMIN), DoctorController.getAllFromDB);
// router.get("/:id", auth(UserRole.SUPER_ADMIN, UserRole.ADMIN), DoctorController.getByIdFromDB);
// router.delete("/:id", auth(UserRole.SUPER_ADMIN, UserRole.ADMIN), DoctorController.deleteFromDB);
// router.delete("/soft/:id", auth(UserRole.SUPER_ADMIN, UserRole.ADMIN), DoctorController.softDeleteFromDB);
// router.patch(
//     "/:id",
//     DoctorController.updateIntoDB
// )
exports.CustomerRoutes = router;
