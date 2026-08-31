import bcrypt from "bcryptjs";
import { prisma } from "@/infra/db/client";
import { createSession } from "@/infra/auth/session";
import type { CreateUserInput, LoginInput, User } from "./types";

const SALT_ROUNDS = 10;

export async function register(input: CreateUserInput): Promise<User> {
  const existing = await prisma.user.findUnique({
    where: { phone: input.phone },
  });

  if (existing) {
    throw new Error("Ce numero de telephone est deja inscrit.");
  }

  const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS);

  const user = await prisma.user.create({
    data: {
      fullName: input.fullName,
      phone: input.phone,
      email: input.email || null,
      passwordHash,
    },
  });

  await createSession(user.id);

  const { passwordHash: _, ...safeUser } = user;
  return safeUser;
}

export async function login(input: LoginInput): Promise<User> {
  const user = await prisma.user.findUnique({
    where: { phone: input.phone },
  });

  if (!user) {
    throw new Error("Identifiants incorrects.");
  }

  const valid = await bcrypt.compare(input.password, user.passwordHash);
  if (!valid) {
    throw new Error("Identifiants incorrects.");
  }

  await createSession(user.id);

  const { passwordHash: _, ...safeUser } = user;
  return safeUser;
}
