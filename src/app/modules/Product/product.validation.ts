import { z } from "zod";

const createProduct = z.object({
  name: z.string({
    required_error: "Product name is required",
  }),
  description: z.string({
    required_error: "Description is required",
  }),
  price: z.number({
    required_error: "Price is required",
  }),
  vendor: z.string({
    required_error: "Vendor is required",
  }),
});

export const ProductValidation = {
  createProduct,
};
