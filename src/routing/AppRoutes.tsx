import { Routes, Route } from "react-router-dom"
import HomePage from "../pages/Home/Home.tsx"
import LoginPage from "../pages/Login/Login.tsx"
import SignUpPage from "../pages/SignUp/SignUp.tsx"
import { useAuth } from "../hooks/useAuth.ts"
import { useFetchProfileOnRouteChange } from "../hooks/useFetchProfileOnRouteChange.ts"
import { apiClient } from "../api/apiClient.ts"
import type { ILoginResponse } from "../types/responses.ts"
import { URLS } from "../api/urls.ts"
import type { IUser } from "../types/auth.ts"
import NotFoundPage from "../pages/NotFound/NotFound.tsx"
import { GuestGuard } from "../auth/GuestGuard.tsx"
import { ACCESS_TOKEN_KEY } from "../auth/constants.ts"

export default function AppRoutes() {
  const { setUser, logout } = useAuth()

  const fetchProfile = async () => {
    try {
      const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY)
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
      localStorage.setItem(ACCESS_TOKEN_KEY, responseJson.access_token)
    } catch (err) {
      console.warn("Failed to fetch profile:", err)
      logout()
    }
  }

  // Fetch user profile on route change
  useFetchProfileOnRouteChange(fetchProfile)

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/login"
        element={
          <GuestGuard>
            <LoginPage />
          </GuestGuard>
        }
      />
      <Route
        path="/sign-up"
        element={
          <GuestGuard>
            <SignUpPage />
          </GuestGuard>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
