import Link from "next/link"
import { getBlogs } from "../services/blogs"

export default async function BlogsPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) {
  const { filter = "" } = await searchParams
  const blogs = (await getBlogs()).filter((b) =>
    b.title.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div className="p-4">
      <h2>Blogs</h2>
      <form className="flex gap-2">
        <label>Filter <input name="filter" defaultValue={filter} className="border" /></label>
        <button type="submit" className="border px-2">search</button>
      </form>
      <ul data-testid="blogs-list">
        {blogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`} className="underline">{blog.title}</Link> by {blog.author}
          </li>
        ))}
      </ul>
    </div>
  )
}