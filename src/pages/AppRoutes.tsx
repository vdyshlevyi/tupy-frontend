import { Routes, Route, Navigate } from "react-router-dom"
import HomePage from "./Home.tsx"
import LoginPage from "./Login/Login.tsx"
import SignUpPage from "./SignUp.tsx"
import { useAuth } from "../hooks/useAuth.ts"
import { useFetchProfileOnRouteChange } from "../hooks/useFetchProfileOnRouteChange.ts"
import { apiClient } from "../api/apiClient.ts"
import type { ILoginResponse } from "../types/responses.ts"
import { URLS } from "../api/urls.ts"
import type { IUser } from "../types/auth.ts"
import NotFoundPage from "./NotFound.tsx"

export default function AppRoutes() {
  const { user, setUser, logout } = useAuth()

  const fetchProfile = async () => {
    try {
      const accessToken = localStorage.getItem("access_token")
      if (!accessToken) {
        console.warn("No access token found, logging out.")
        logout()
        return
      }

      const responseJson = await apiClient.get<ILoginResponse>(
        URLS.users.profile,
      )
      const newUser: IUser = {
        id: responseJson.id,
        first_name: responseJson.first_name || null,
        last_name: responseJson.last_name || null,
        email: responseJson.email,
      }
      // Update user in state and localStorage
      setUser(newUser)
      localStorage.setItem("user", JSON.stringify(newUser))
      localStorage.setItem("access_token", responseJson.access_token)
    } catch (err) {
      console.warn("Failed to fetch profile:", err)
      logout()
    }
  }

  // Fetch user profile on route change
  useFetchProfileOnRouteChange(fetchProfile)

  return (
    <Routes>
      <Route
        path="/"
        element={user ? <HomePage /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/login"
        element={!user ? <LoginPage /> : <Navigate to="/" replace />}
      />
      <Route
        path="/register"
        element={!user ? <SignUpPage /> : <Navigate to="/" replace />}
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
