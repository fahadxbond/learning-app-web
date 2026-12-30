import RootLayout from '../layouts/RootLayout'
import type { User } from '../features/auth/types'
import './UsersPage.css'

// Sample data for now. Later this list will come from the backend (GET /users).
const SAMPLE_USERS: User[] = [
  { id: 1, name: 'Student One', email: 'student1@example.com' },
  { id: 2, name: 'Student Two', email: 'student2@example.com' },
  { id: 3, name: 'Teacher One', email: 'teacher1@example.com' },
]

function UsersPage() {
  const users = SAMPLE_USERS

  return (
    <RootLayout>
      <h2 className="page-title">Users</h2>
      <p>Sample data. This list will load from the backend once login is connected.</p>

      {users.length === 0 ? (
        <p>No users yet.</p>
      ) : (
        <table className="users-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </RootLayout>
  )
}

export default UsersPage
