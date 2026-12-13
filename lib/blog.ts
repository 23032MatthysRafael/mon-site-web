"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

export type Post = {
  title: string;
  content: string;
};

const posts: Post[] = [
  {
    title: "Bienvenue sur mon blog",
    content: "Test du super blog trop magnifique ",
  },
];


export async function getPosts() {
  return posts;
}

export async function getPost(id: number) {
  return posts[id];
}

export async function createPost(form: FormData) {
  const title = String(form.get("title") ?? "").trim();
  const content = String(form.get("content") ?? "").trim();

  if (!title || !content) return;

  posts.push({ title, content });
  redirect("/blog");
}

export async function editPost(form: FormData) {
  const id = Number(form.get("id"));
  const title = String(form.get("title") ?? "").trim();
  const content = String(form.get("content") ?? "").trim();

  if (posts[id] && title && content) {
    posts[id] = { title, content };
  }
  redirect("/blog");
}

export async function deletePost(id: number) {
  posts.splice(id, 1);
  redirect((await headers()).get("referer") ?? "/blog");
}