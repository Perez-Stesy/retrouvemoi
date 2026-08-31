import { NextResponse } from "next/server";
import { register } from "@/domain/identity/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, phone, email, password } = body;

    if (!fullName?.trim() || !phone?.trim() || !password || password.length < 6) {
      return NextResponse.json(
        { error: "Nom, telephone et mot de passe (6 car. min.) sont obligatoires." },
        { status: 400 }
      );
    }

    const user = await register({ fullName, phone, email, password });
    return NextResponse.json(user);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Erreur inconnue";
    const status = message.includes("deja inscrit") ? 409 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
