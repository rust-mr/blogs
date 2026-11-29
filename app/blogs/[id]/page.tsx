import { Suspense } from "react"
import { notFound } from "next/navigation"
import { getBlogById } from "../../services/blogs"
import { likeBlog } from "../../actions/blogs"

type Params = Promise<{ id: string }>

const BlogDetails = async ({ params }: { params: Params }) => {
    const { id } = await params
    const blog = await getBlogById(Number(id))

    if (!blog) {
        notFound()
    }

    return (
        <div>
            <h2>{blog.title}</h2>
            <h3>{blog.author}</h3>
            <a href={blog.url}>Link</a>
            <form action={likeBlog}>
                <input type="hidden" name="id" value={blog.id} />
                <button type="submit">
                    Like
                </button>
                <h4>Likes: {blog.likes}</h4>
            </form>
        </div>
    )
}

const BlogPage = ({ params }: { params: Params }) => {
    return (
        <Suspense fallback={<p>Loading blog...</p>}>
            <BlogDetails params={params} />
        </Suspense>
    )
}

export default BlogPage
