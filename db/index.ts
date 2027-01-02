import { drizzle } from "drizzle-orm/node-postgres"
import * as schema from "./schema"

const url = process.env.DATABASE_URL!.replace("sslmode=require", "sslmode=verify-full")

export const db = drizzle(url, { schema })
