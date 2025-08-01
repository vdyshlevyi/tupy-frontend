import { useAuth } from "../hooks/useAuth.ts"
import { useNavigate } from "react-router-dom"
import MapView from "../components/MapView.tsx"

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/login", { replace: true })
  }

  return (
    <div>
      <h1>
        Welcome to the Profile Page, {user?.first_name} {user?.last_name}
      </h1>
      <p>id: {user?.id}</p>
      <p>Email: {user?.email}</p>
      <MapView />

      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}
