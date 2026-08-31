import { z } from "zod";

export const registerSchema = z.object({
  fullName: z
    .string()
    .min(2, "Le nom doit contenir au moins 2 caracteres")
    .max(100, "Le nom est trop long"),
  phone: z
    .string()
    .min(8, "Numero de telephone invalide")
    .max(20, "Numero de telephone trop long"),
  email: z.string().email("Email invalide").optional().or(z.literal("")),
  password: z
    .string()
    .min(6, "Le mot de passe doit contenir au moins 6 caracteres")
    .max(100, "Le mot de passe est trop long"),
});

export const loginSchema = z.object({
  phone: z.string().min(1, "Le telephone est requis"),
  password: z.string().min(1, "Le mot de passe est requis"),
});

export const declarationSchema = z.object({
  type: z.enum(["perdu", "trouve"], {
    message: "Type invalide",
  }),
  documentType: z.string().min(1, "Le type de document est requis"),
  fullName: z
    .string()
    .min(2, "Le nom doit contenir au moins 2 caracteres")
    .max(100, "Le nom est trop long"),
  documentNumber: z.string().optional().or(z.literal("")),
  city: z.string().min(1, "La ville est requise"),
  phone: z
    .string()
    .min(8, "Numero de telephone invalide")
    .max(20, "Numero de telephone trop long"),
  description: z.string().optional().or(z.literal("")),
});

export const messageSchema = z.object({
  declarationId: z.string().min(1, "Declaration requise"),
  content: z
    .string()
    .min(1, "Le message ne peut pas etre vide")
    .max(1000, "Le message est trop long"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type DeclarationInput = z.infer<typeof declarationSchema>;
export type MessageInput = z.infer<typeof messageSchema>;
