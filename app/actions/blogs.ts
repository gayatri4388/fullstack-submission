"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { addBlog } from "../services/blogs"

export async function createBlog(formData: FormData) {
  addBlog(
    formData.get("title") as string,
    formData.get("author") as string,
    formData.get("url") as string
  )
  revalidatePath("/blogs")
  redirect("/blogs")
}
