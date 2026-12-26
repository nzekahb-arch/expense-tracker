import { z } from "zod";

export const transactionSchema = z.object({
  type: z.enum(["expense", "income"]),

  amount: z
    .string()
    .regex(/^\d+$/, "Enter an amount greater than 0")
    .refine((value) => Number(value) > 0, "Enter an amount greater than 0")
    .refine((value) => Number(value) <= 100_000_000, "Amount is too large"),

  title: z
    .string()
    .trim()
    .min(2, "Add a short title (2–40 characters)")
    .max(40, "Add a short title (2–40 characters)"),

  categoryId: z.string().min(1, "Choose a category"),

  date: z
    .date()
    .refine((value) => value <= new Date(), "Date can't be in the future"),

  note: z.string().max(120, "Keep notes under 120 characters"),
});

export type FormValues = z.infer<typeof transactionSchema>;
