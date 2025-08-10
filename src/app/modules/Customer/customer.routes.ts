import express, { NextFunction, Request, Response } from "express";



const router = express.Router();

// router.get("/", auth(UserRole.SUPER_ADMIN, UserRole.ADMIN), DoctorController.getAllFromDB);

// router.get("/:id", auth(UserRole.SUPER_ADMIN, UserRole.ADMIN), DoctorController.getByIdFromDB);
// router.delete("/:id", auth(UserRole.SUPER_ADMIN, UserRole.ADMIN), DoctorController.deleteFromDB);
// router.delete("/soft/:id", auth(UserRole.SUPER_ADMIN, UserRole.ADMIN), DoctorController.softDeleteFromDB);

// router.patch(
//     "/:id",
//     DoctorController.updateIntoDB
// )



export const CustomerRoutes = router;