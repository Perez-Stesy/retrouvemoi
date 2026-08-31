import { NextResponse } from "next/server";
import { getCurrentUser } from "@/infra/auth/session";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ user: null });
  }
  const { id, fullName, phone, email, createdAt } = user as {
    id: string;
    fullName: string;
    phone: string;
    email?: string;
    createdAt?: Date;
  };
  return NextResponse.json({ user: { id, fullName, phone, email, createdAt } });
}
