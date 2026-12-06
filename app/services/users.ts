import { desc, eq } from "drizzle-orm"
import { db } from "../../db"
import { blogs, users } from "../../db/schema"

export const getUsers = async () => {
    return await db.query.users.findMany({
        orderBy: [desc(users.id)],
    })
}

export const getUserWithBlogs = async (username: string) => {
    return db.query.users.findFirst({
        where: eq(users.username, username),
        with: { blogs: true },
    })
}

export const getNotesByUserId = async (userId: number) => {
    return db.query.blogs.findMany({
        where: eq(blogs.userId, userId),
    })
}