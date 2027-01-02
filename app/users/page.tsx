import { connection } from "next/server"
import { getUsers } from "../services/users"

export default async function UsersPage() {
  await connection()
  const users = await getUsers()

  return (
    <div className="p-4">
      <h2>Users</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}><a href={`/users/${user.id}`} className="underline">{user.name}</a> ({user.username})</li>
        ))}
      </ul>
    </div>
  )
}
