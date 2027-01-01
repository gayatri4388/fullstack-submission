import { getBlogs } from "../services/blogs"

export default function BlogsPage() {
  return (
    <div className="p-4">
      <h2>Blogs</h2>
      <ul data-testid="blogs-list">
        {getBlogs().map((blog) => (
          <li key={blog.id}>
            {blog.title} by {blog.author}, {blog.url}, likes: {blog.likes}
          </li>
        ))}
      </ul>
    </div>
  )
}
