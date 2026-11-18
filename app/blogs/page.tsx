import { Suspense } from 'react'
import { getBlogs } from '../services/blogs'
import BlogList from './BlogList'

const Blogs = () => {
  const allBlogs = getBlogs();

  return (
    <div>
      <h2>Blogs</h2>
      <Suspense fallback={<p>Loading blogs...</p>}>
        <BlogList blogs={allBlogs} />
      </Suspense>
    </div>
  )
}
export default Blogs
