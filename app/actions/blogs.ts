"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { addBlog, addLike } from "../services/blogs"

export async function createBlog(formData: FormData) {
  await addBlog(
    formData.get("title") as string,
    formData.get("author") as string,
    formData.get("url") as string
  )
  revalidatePath("/blogs")
  redirect("/blogs")
}

export async function likeBlog(formData: FormData) {
  const id = Number(formData.get("id"))
  await addLike(id)
  revalidatePath(`/blogs/${id}`)
  revalidatePath("/blogs")
}
