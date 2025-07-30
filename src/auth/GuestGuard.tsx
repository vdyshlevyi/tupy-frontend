import { Navigate } from "react-router-dom"

export function GuestGuard({ children }: { children: React.ReactNode }) {
  const user = localStorage.getItem("access_token")

  if (user) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}
