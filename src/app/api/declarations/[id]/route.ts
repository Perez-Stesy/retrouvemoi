import { NextResponse } from "next/server";
import { getCurrentUser } from "@/infra/auth/session";
import { getDeclaration, updateDeclarationStatus } from "@/domain/declaration/service";
import { getMatches } from "@/domain/matching/service";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const declaration = await getDeclaration(id);

  if (!declaration) {
    return NextResponse.json({ error: "Declaration introuvable." }, { status: 404 });
  }

  const matches = await getMatches(id);
  return NextResponse.json({ declaration, matches });
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Non authentifie." }, { status: 401 });
  }

  const { id } = await params;
  const { status } = await req.json();

  if (status !== "actif" && status !== "resolu") {
    return NextResponse.json({ error: "Statut invalide." }, { status: 400 });
  }

  try {
    const updated = await updateDeclarationStatus(id, user.id, status);
    return NextResponse.json({ declaration: updated });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Erreur inconnue";
    return NextResponse.json({ error: message }, { status: 403 });
  }
}
