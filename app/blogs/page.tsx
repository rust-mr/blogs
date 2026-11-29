import { Suspense } from 'react'
import { getBlogs } from '../services/blogs'
import BlogList from './BlogList'

const BlogsData = async () => {
  const allBlogs = await getBlogs()
  return <BlogList blogs={allBlogs} />
}

const Blogs = () => {
  return (
    <div>
      <h2>Blogs</h2>
      <Suspense fallback={<p>Loading blogs...</p>}>
        <BlogsData />
      </Suspense>
    </div>
  )
}
export default Blogs
