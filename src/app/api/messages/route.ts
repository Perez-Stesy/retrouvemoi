import { NextResponse } from "next/server";
import { getCurrentUser } from "@/infra/auth/session";
import { getMessages, sendMessage } from "@/domain/messaging/service";

export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Non authentifie." }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const declarationId = searchParams.get("declarationId");

  if (!declarationId) {
    return NextResponse.json({ error: "declarationId requis." }, { status: 400 });
  }

  const declaration = await import("@/infra/db/client").then(({ prisma }) =>
    prisma.declaration.findUnique({ where: { id: declarationId }, select: { userId: true } })
  );
  if (!declaration) {
    return NextResponse.json({ error: "Declaration introuvable." }, { status: 404 });
  }

  const messages = await getMessages(declarationId);
  return NextResponse.json({ messages });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Vous devez etre connecte." },
      { status: 401 }
    );
  }

  const { declarationId, content } = await req.json();

  if (!declarationId || !content?.trim()) {
    return NextResponse.json({ error: "Message vide." }, { status: 400 });
  }

  const declaration = await import("@/infra/db/client").then(({ prisma }) =>
    prisma.declaration.findUnique({ where: { id: declarationId }, select: { userId: true } })
  );
  if (!declaration) {
    return NextResponse.json({ error: "Declaration introuvable." }, { status: 404 });
  }

  try {
    const message = await sendMessage(user.id, { declarationId, content });
    return NextResponse.json({ message }, { status: 201 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Erreur inconnue";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
