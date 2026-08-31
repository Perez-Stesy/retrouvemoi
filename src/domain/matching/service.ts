import { prisma } from "@/infra/db/client";
import { findMatches } from "./matcher";
import { sendMatchNotification } from "@/infra/email/service";

export async function getMatches(declarationId: string) {
  const declaration = await prisma.declaration.findUnique({
    where: { id: declarationId },
  });

  if (!declaration) return [];

  const pool = await prisma.declaration.findMany({
    where: {
      status: "actif",
      documentType: declaration.documentType,
      city: declaration.city,
    },
  });

  return findMatches(declaration, pool);
}

export async function checkAndNotifyMatches(declarationId: string) {
  const declaration = await prisma.declaration.findUnique({
    where: { id: declarationId },
  });

  if (!declaration || declaration.type !== "trouve") return;

  const matches = await getMatches(declarationId);

  for (const match of matches.slice(0, 3)) {
    const lostDeclaration = await prisma.declaration.findUnique({
      where: { id: match.id },
      include: { user: true },
    });

    if (lostDeclaration?.user.email) {
      await sendMatchNotification(
        lostDeclaration.user.email,
        lostDeclaration.user.fullName,
        declaration.documentType,
        declaration.city
      );
    }
  }
}
