import { BrowserRouter } from "react-router-dom"
import AppRoutes from "./routing/AppRoutes"
import "./App.css"

export default function App() {
  return (
    <div className="container">
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </div>
  )
}
