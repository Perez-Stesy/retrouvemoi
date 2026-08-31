import { prisma } from "@/infra/db/client";
import type { Message, SendMessageInput } from "./types";

export async function getMessages(declarationId: string): Promise<Message[]> {
  return prisma.message.findMany({
    where: { declarationId },
    orderBy: { createdAt: "asc" },
    include: { sender: { select: { fullName: true, id: true } } },
  });
}

export async function sendMessage(
  senderId: string,
  input: SendMessageInput
): Promise<Message> {
  const declaration = await prisma.declaration.findUnique({
    where: { id: input.declarationId },
  });

  if (!declaration) {
    throw new Error("Declaration introuvable.");
  }

  return prisma.message.create({
    data: {
      declarationId: input.declarationId,
      senderId,
      content: input.content,
    },
    include: { sender: { select: { fullName: true, id: true } } },
  });
}
