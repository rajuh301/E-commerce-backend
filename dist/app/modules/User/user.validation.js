"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userValidation = void 0;
const zod_1 = require("zod");
const createAdmin = zod_1.z.object({
    password: zod_1.z.string({
        required_error: "Password is required"
    }),
    admin: zod_1.z.object({
        name: zod_1.z.string({
            required_error: "Name is required"
        }),
        email: zod_1.z.string({
            required_error: "Email is required"
        }),
        contactNumber: zod_1.z.string({
            required_error: "Contact number is required"
        }),
    })
});
const createVendor = zod_1.z.object({
    password: zod_1.z.string({
        required_error: "Password is required"
    }),
    vendor: zod_1.z.object({
        name: zod_1.z.string({
            required_error: "Name is required"
        }),
        email: zod_1.z.string({
            required_error: "Email is required"
        }),
        contactNumber: zod_1.z.string({
            required_error: "Contact number is required"
        }),
        address: zod_1.z.string().optional(),
    })
});
const createCustomer = zod_1.z.object({
    password: zod_1.z.string({
        required_error: "Password is required"
    }),
    customer: zod_1.z.object({
        name: zod_1.z.string({
            required_error: "Name is required"
        }),
        email: zod_1.z.string({
            required_error: "Email is required"
        }),
        contactNumber: zod_1.z.string({
            required_error: "Contact number is required"
        }),
        address: zod_1.z.string({
            required_error: "Address is required"
        }),
        postcode: zod_1.z.string({
            required_error: "Post code is required"
        })
    })
});
const updateStatus = zod_1.z.object({
    status: zod_1.z.string({
        required_error: "Status is required"
    }).default("ACTIVE")
});
exports.userValidation = {
    createAdmin,
    updateStatus,
    createVendor,
    createCustomer
};
