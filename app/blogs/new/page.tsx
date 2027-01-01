import { createBlog } from "../../actions/blogs"

export default function NewBlogPage() {
  return (
    <form action={createBlog} className="p-4 flex flex-col gap-2 max-w-sm">
      <h2>Create a new blog</h2>
      <label>Title <input name="title" required className="border" /></label>
      <label>Author <input name="author" required className="border" /></label>
      <label>URL <input name="url" required className="border" /></label>
      <button type="submit" data-testid="create-blog-button" className="border p-1">
        Create
      </button>
    </form>
  )
}
