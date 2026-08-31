import { NextResponse } from "next/server";
import { login } from "@/domain/identity/auth";

export async function POST(req: Request) {
  try {
    const { phone, password } = await req.json();

    if (!phone?.trim() || !password) {
      return NextResponse.json(
        { error: "Telephone et mot de passe requis." },
        { status: 400 }
      );
    }

    const user = await login({ phone, password });
    return NextResponse.json(user);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Erreur inconnue";
    return NextResponse.json({ error: message }, { status: 401 });
  }
}
