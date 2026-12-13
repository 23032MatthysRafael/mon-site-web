"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { postsTable } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";

export async function getPosts() {
  return await db.select().from(postsTable);
}

export async function getPost(id: string) {
  const posts = await db.select().from(postsTable).where(eq(postsTable.id, id));
  return posts[0] ?? null;
}

export async function createPost(form: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const title = String(form.get("title") ?? "").trim();
  const content = String(form.get("content") ?? "").trim();
  if (!title || !content) return;

  await db.insert(postsTable).values({ title, content });
  revalidatePath("/blog");
  redirect("/blog");
}

export async function editPost(form: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const id = String(form.get("id") ?? "");
  const title = String(form.get("title") ?? "").trim();
  const content = String(form.get("content") ?? "").trim();
  if (!id || !title || !content) return;

  await db
    .update(postsTable)
    .set({ title, content })
    .where(eq(postsTable.id, id));
  revalidatePath("/blog");
  redirect("/blog");
}

export async function deletePost(id: string) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  await db.delete(postsTable).where(eq(postsTable.id, id));
  revalidatePath("/blog");
}