import { z } from "zod";

export const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        variantId: z.string().min(1),
        quantity: z.coerce.number().int().min(1).max(20),
      })
    )
    .min(1, "Votre panier est vide")
    .max(50),
  shipping: z.object({
    address: z.string().trim().min(5, "Adresse trop courte").max(200),
    city: z.string().trim().min(2, "Ville requise").max(100),
    zip: z
      .string()
      .trim()
      .max(10, "Code postal invalide")
      .optional()
      .default(""),
    phone: z
      .string()
      .trim()
      .transform((v) => v.replace(/[\s.\-()]/g, ""))
      .refine((v) => /^\+?\d{8,15}$/.test(v), "Numéro de téléphone invalide"),
  }),
  paymentMethod: z.literal("COD"),
});