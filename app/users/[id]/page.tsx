import Link from "next/link"
import { notFound } from "next/navigation"
import { getNotesByUserId, getUserWithBlogs } from "../../services/users"

const UserPage = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params
    const user = await getUserWithBlogs(Number(id))

    if (!user) {
        notFound()
    }

    const notes = await getNotesByUserId(user.id)

    return (
        <div>
            <h2>{user.name}</h2>
            <p>Username: {user.username}</p>
            <h3>Blogs</h3>
            {/* <ul>
                {user.blogs.map((blog) => (
                    <li key={blog.id}>
                        <Link href={`/blogs/${blog.id}`}>{blog.url}</Link>
                        <Link href={`/users/${blog.userId}`}>{blog.author}</Link>
                        <h2>{blog.title}</h2>
                        Likes: <p>{blog.likes}</p>
                        Important: <p>{blog.important}</p>
                    </li>
                ))}
            </ul> */}
        </div>
    )
}

export default UserPage