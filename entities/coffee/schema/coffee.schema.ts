
import { z } from "zod";

export const createCoffeeSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  description: z.string().min(1, { message: "Description is required" }),
  price: z.number().positive({ message: "Price must be positive" }),
  image: z.string().min(1, { message: "Image is required" }),
  category: z.string().min(1, { message: "Category is required" }),
});

export type CreateCoffeeSchema = z.infer<typeof createCoffeeSchema>;

export const editCoffeeSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  description: z.string().min(1, { message: "Description is required" }),
  price: z.number().positive({ message: "Price must be positive" }),
  image: z.string().min(1, { message: "Image is required" }),
  category: z.string().min(1, { message: "Category is required" }),
});

export type EditCoffeeSchema = z.infer<typeof editCoffeeSchema>;
