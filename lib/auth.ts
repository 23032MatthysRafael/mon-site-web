"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHmac, timingSafeEqual } from "crypto";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { usersTable } from "@/db/schema";

const COOKIE_NAME = "session";

export type AuthState = {
  error?: string;
} | null;

function sign(value: string): string {
  const secret = process.env.SECRET;
  if (!secret) throw new Error("Variable SECRET manquante dans .env");
  const sig = createHmac("sha256", secret).update(value).digest("hex");
  return `${value}.${sig}`;
}

function verify(signedValue: string): string | null {
  const secret = process.env.SECRET;
  if (!secret) return null;
  const lastDot = signedValue.lastIndexOf(".");
  if (lastDot === -1) return null;
  const value = signedValue.slice(0, lastDot);
  const sig = signedValue.slice(lastDot + 1);
  const expected = createHmac("sha256", secret).update(value).digest("hex");
  if (sig.length !== expected.length) return null;
  if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  return value;
}

export async function register(
  _prevState: AuthState,
  form: FormData
): Promise<AuthState> {

  const loginValue = String(form.get("login") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!loginValue || !password) {
    return { error: "Veuillez remplir tous les champs." };
  }

  const existing = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.login, loginValue));
  if (existing.length > 0) {
    return { error: "Cet identifiant est déjà utilisé." };
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await db.insert(usersTable).values({
    login: loginValue,
    password: hashedPassword,
  });

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, sign(loginValue), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  redirect("/blog");
}

export async function login(
  _prevState: AuthState,
  form: FormData
): Promise<AuthState> {


  const loginValue = String(form.get("login") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!loginValue || !password) {
    return { error: "Veuillez remplir tous les champs." };
  }

  const users = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.login, loginValue));
  const user = users[0];
  if (!user) {
    return { error: "Identifiant ou mot de passe incorrect." };
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return { error: "Identifiant ou mot de passe incorrect." };
  }

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, sign(user.login), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  redirect("/blog");
}

export async function logout() {


  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
  redirect("/login");
}

export async function getCurrentUser(): Promise<string | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(COOKIE_NAME)?.value;
  if (!raw) return null;
  return verify(raw);
}