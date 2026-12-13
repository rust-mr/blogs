import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getUserWithBlogs } from "../../services/users"

type Params = Promise<{ username: string }>

const UserDetails = async ({ params }: { params: Params }) => {
    const { username } = await params
    const user = await getUserWithBlogs(decodeURIComponent(username))

    if (!user) {
        notFound()
    }

    return (
        <div>
            <h2>{user.name}</h2>
            <p>Username: {user.username}</p>
            <h3>Blogs</h3>
            <ul>
                {user.blogs.map((blog) => (
                    <li key={blog.id}>
                        <div>
                            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}

const UserPage = ({ params }: { params: Params }) => {
    return (
        <Suspense fallback={<p>Loading user...</p>}>
            <UserDetails params={params} />
        </Suspense>
    )
}

export default UserPage
