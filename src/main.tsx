import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.tsx"
import { AuthProvider } from "./context/AuthContextProvider.tsx"

createRoot(document.getElementById("root")!).render(
  // Wrapping the App component with AuthProvider to provide authentication context
  <AuthProvider>
    <StrictMode>
      <App />
    </StrictMode>
  </AuthProvider>,
)
