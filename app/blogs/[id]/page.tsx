import { notFound } from "next/navigation"
import { getBlogById } from "../../services/blogs"

export default async function BlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const blog = getBlogById(Number(id))
  if (!blog) notFound()

  return (
    <div className="p-4">
      <h2>{blog.title}</h2>
      <p>Author: {blog.author}</p>
      <p><a href={blog.url}>{blog.url}</a></p>
      <p>Likes: {blog.likes}</p>
    </div>
  )
}
