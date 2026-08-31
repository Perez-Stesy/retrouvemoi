import { prisma } from "@/infra/db/client";
import type { CreateDeclarationInput } from "./types";

export async function createDeclaration(
  userId: string,
  input: CreateDeclarationInput
) {
  return prisma.declaration.create({
    data: {
      type: input.type,
      documentType: input.documentType,
      fullName: input.fullName,
      documentNumber: input.documentNumber || null,
      city: input.city,
      phone: input.phone,
      description: input.description || null,
      userId,
    },
  });
}

export async function getDeclaration(id: string) {
  return prisma.declaration.findUnique({ where: { id } });
}

export async function getDeclarations(filters?: {
  type?: string;
  documentType?: string;
  city?: string;
  q?: string;
  userId?: string;
}) {
  const where: Record<string, unknown> = { status: "actif" };

  if (filters?.type) where.type = filters.type;
  if (filters?.documentType) where.documentType = filters.documentType;
  if (filters?.city) where.city = filters.city;
  if (filters?.userId) where.userId = filters.userId;

  if (filters?.q) {
    where.OR = [
      { fullName: { contains: filters.q } },
      { documentNumber: { contains: filters.q } },
      { city: { contains: filters.q } },
    ];
  }

  return prisma.declaration.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 100,
  });
}

export async function updateDeclarationStatus(
  id: string,
  userId: string,
  status: string
) {
  const declaration = await prisma.declaration.findUnique({ where: { id } });

  if (!declaration || declaration.userId !== userId) {
    throw new Error("Action non autorisee.");
  }

  return prisma.declaration.update({
    where: { id },
    data: { status },
  });
}
