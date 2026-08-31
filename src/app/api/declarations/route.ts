import { NextResponse } from "next/server";
import { getCurrentUser } from "@/infra/auth/session";
import { createDeclaration, getDeclarations } from "@/domain/declaration/service";
import { checkAndNotifyMatches } from "@/domain/matching/service";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const declarations = await getDeclarations({
    type: searchParams.get("type") || undefined,
    documentType: searchParams.get("documentType") || undefined,
    city: searchParams.get("city") || undefined,
    q: searchParams.get("q") || undefined,
  });

  return NextResponse.json({ declarations });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Vous devez etre connecte." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const { type, documentType, fullName, city, phone, documentNumber, description } = body;

    if (!type || !documentType || !fullName?.trim() || !city || !phone?.trim()) {
      return NextResponse.json(
        { error: "Champs obligatoires manquants." },
        { status: 400 }
      );
    }

    const declaration = await createDeclaration(user.id, {
      type,
      documentType,
      fullName,
      city,
      phone,
      documentNumber,
      description,
    });

    // Check for matches and send notifications (non-blocking)
    if (type === "trouve") {
      checkAndNotifyMatches(declaration.id).catch(console.error);
    }

    return NextResponse.json(declaration, { status: 201 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Erreur inconnue";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
