import { useEffect } from "react"
import { useLocation } from "react-router-dom"

export const useFetchProfileOnRouteChange = (fetchProfile: () => void) => {
  const location = useLocation()

  useEffect(() => {
    const access_token = localStorage.getItem("access_token")
    if (access_token && access_token !== "undefined") return
    fetchProfile()
  }, [location.pathname, fetchProfile])
}
