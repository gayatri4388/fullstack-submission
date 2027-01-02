import Link from "next/link"
import { notFound } from "next/navigation"
import { getBlogsByUser, getUserById } from "../../services/users"

export default async function UserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const user = await getUserById(Number(id))
  if (!user) notFound()
  const blogs = await getBlogsByUser(user.id)

  return (
    <div className="p-4">
      <h2>{user.name}</h2>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`} className="underline">{blog.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
