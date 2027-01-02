import Link from "next/link"
import "./globals.css"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="p-4 flex gap-4">
          <Link href="/">home</Link>
          <Link href="/blogs">blogs</Link>
          <Link href="/users">users</Link>
          <Link href="/blogs/new">new blog</Link>
        </nav>
        {children}
      </body>
    </html>
  )
}
