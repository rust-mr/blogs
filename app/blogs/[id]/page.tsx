import { Suspense } from "react"
import { notFound } from "next/navigation"
import { getBlogById } from "../../services/blogs"

type Params = Promise<{ id: string }>

const BlogDetails = async ({ params }: { params: Params }) => {
    const { id } = await params
    const blog = getBlogById(Number(id))

    if (!blog) {
        notFound()
    }

    return (
        <div>
            <h2>{blog.title}</h2>
            <h3>{blog.author}</h3>
            <h4>{blog.url}</h4>
            <h4>Likes: {blog.likes}</h4>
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
