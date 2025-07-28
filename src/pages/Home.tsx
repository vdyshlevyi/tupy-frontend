import { useAuth } from "../hooks/useAuth.ts"

export default function HomePage() {
  const { user, logout } = useAuth()
  const handleLogout = () => {
    logout()
    window.location.href = "/login" // optional: redirect to login
  }

  return (
    <div>
      <h1>
        Welcome to the Home Page, {user?.first_name} {user?.last_name}
      </h1>
      <p>id: {user?.id}</p>
      <p>Email: {user?.email}</p>

      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}
