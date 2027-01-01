import Link from "next/link"
import { getBlogs } from "../services/blogs"

export default function BlogsPage() {
  return (
    <div className="p-4">
      <h2>Blogs</h2>
      <ul data-testid="blogs-list">
        {getBlogs().map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`} className="underline">{blog.title}</Link> by {blog.author}
          </li>
        ))}
      </ul>
    </div>
  )
}
