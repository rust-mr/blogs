'use client'

import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

type Blog = {
  id: number
  title: string
  author: string
  url: string
  likes: number
}

const BlogList = ({ blogs }: { blogs: Blog[] }) => {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()

  const filter = searchParams.get('filter') ?? ''

  const handleSearch = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set('filter', value)
    } else {
      params.delete('filter')
    }
    const query = params.toString()
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  const filteredBlogs = blogs.filter(b =>
    b.title.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <>
      <input
        placeholder='Search blogs'
        defaultValue={filter}
        onChange={(e) => handleSearch(e.target.value)}
      />
      <ul>
        {filteredBlogs.map(blog => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
          </li>
        ))}
      </ul>
    </>
  )
}

export default BlogList
