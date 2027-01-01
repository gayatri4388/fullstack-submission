const blogs = [
  { id: 1, title: "Learning Next.js", author: "Gayathri", url: "https://nextjs.org", likes: 3 },
  { id: 2, title: "Learning React", author: "Gayathri", url: "https://react.dev", likes: 5 },
]

export const getBlogs = () => [...blogs].sort((a, b) => b.likes - a.likes)

export const addBlog = (title: string, author: string, url: string) => {
  blogs.push({ id: blogs.length + 1, title, author, url, likes: 0 })
}

export const getBlogById = (id: number) => blogs.find((b) => b.id === id)

export const addLike = (id: number) => {
  const blog = blogs.find((b) => b.id === id)
  if (blog) blog.likes += 1
}
