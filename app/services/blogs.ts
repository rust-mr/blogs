import { desc, eq } from "drizzle-orm"
import { db } from "../../db"
import { blogs, users } from "../../db/schema"
import { getCurrentUser } from "./session"


export const addBlog = async (title: string, userId: number, url: string) => {
    const user = await getCurrentUser()
    if (!user) {
        throw new Error("Not logged in")
    }

    await db.insert(blogs).values({ title, author: user.name, userId, url })
}

export const getBlogById = async (id: number) => {
    return db.query.blogs.findFirst({
        where: eq(blogs.id, id),
    })
}

export const buttonLike = async (id: number) => {
    const blog = await getBlogById(id);

    if (blog) {
        await db
            .update(blogs)
            .set({ likes: blog.likes += 1 })
            .where(eq(blogs.id, id))
    }
}

export const getBlogs = async () => {
    return await db.query.blogs.findMany({
        orderBy: [desc(blogs.likes)],
    })
}