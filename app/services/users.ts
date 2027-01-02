import { db } from "../../db"
import { users } from "../../db/schema"

export const getUsers = () => db.select().from(users)

export const getUserById = (id: number) =>
  db.query.users.findFirst({ where: (u, { eq }) => eq(u.id, id) })

export const getBlogsByUser = (id: number) =>
  db.query.blogs.findMany({ where: (b, { eq }) => eq(b.userId, id) })
