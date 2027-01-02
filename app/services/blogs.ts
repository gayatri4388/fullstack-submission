import { desc, eq, sql } from "drizzle-orm"
import { db } from "../../db"
import { blogs, users } from "../../db/schema"

export const getBlogs = () => db.select().from(blogs).orderBy(desc(blogs.likes))

export const getBlogById = async (id: number) => {
  const result = await db.select().from(blogs).where(eq(blogs.id, id))
  return result[0]
}

export const addBlog = async (title: string, author: string, url: string) => {
  await db.insert(blogs).values({ title, author, url, userId: (await db.select().from(users).limit(1))[0]?.id })
}

export const addLike = async (id: number) => {
  await db.update(blogs).set({ likes: sql`${blogs.likes} + 1` }).where(eq(blogs.id, id))
}
