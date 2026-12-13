"use server"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { addBlog, buttonLike } from "../services/blogs"
import { auth } from "@/auth"


export const createBlog = async (formData: FormData) => {
    const session = await auth()
    if (!session) {
        redirect("/login")
    }
    const title = formData.get("title") as string
    const userId = Number(formData.get("userId"))
    const url = formData.get("url") as string

    await addBlog(title, userId, url)

    revalidatePath("/blogs")
    redirect("/blogs")
}

export const likeBlog = async (formData: FormData) => {
    const id = Number(formData.get("id"))
    await buttonLike(id)
    revalidatePath(`/blogs/${id}`)
    revalidatePath("/blogs")
}