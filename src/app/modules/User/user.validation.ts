import { string, z } from "zod";

const createAdmin = z.object({
    password: z.string({
        required_error: "Password is required"
    }),
    admin: z.object({
        name: z.string({
            required_error: "Name is required"
        }),
        email: z.string({
            required_error: "Email is required"
        }),

        contactNumber: z.string({
            required_error: "Contact number is required"
        }),
    })
});


const createVendor = z.object({
    password: z.string({
        required_error: "Password is required"
    }),
    vendor: z.object({
        name: z.string({
            required_error: "Name is required"
        }),
        email: z.string({
            required_error: "Email is required"
        }),

        contactNumber: z.string({
            required_error: "Contact number is required"
        }),

        address: z.string().optional(),


    })
});



const createCustomer = z.object({
    password: z.string({
        required_error: "Password is required"
    }),
    customer: z.object({
        name: z.string({
            required_error: "Name is required"
        }),
        email: z.string({
            required_error: "Email is required"
        }),

        contactNumber: z.string({
            required_error: "Contact number is required"
        }),

        address: z.string({
            required_error: "Address is required"
        }),
        postcode: z.string({
            required_error: "Post code is required"
        })

    })
});



const updateStatus = z.object({
    status: z.string({
        required_error: "Status is required"
    }).default("ACTIVE")
})



export const userValidation = {
    createAdmin,
    updateStatus,
    createVendor,
    createCustomer
}
