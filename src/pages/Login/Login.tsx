import InputIcon from "../../components/InputIcon/InputIcon.tsx"
import "./Login.css"
import { useForm } from "react-hook-form"
import { useAuth } from "../../hooks/useAuth.ts"

export default function LoginPage() {
  const { register, handleSubmit } = useForm()
  const auth = useAuth()

  if (auth.user) {
    window.location.href = "/" // If user is already logged in, redirect to home page
  }

  const onSubmit = (data) => {
    console.log(data)
    auth.login(data.email, data.password)
  }

  return (
    <div className="login-page">
      <h4 className="title">Log In!</h4>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="field">
          <InputIcon iconType="email" />
          <input
            id="email"
            {...register("email")}
            placeholder="Email"
            className="input-field"
            type="email"
            required
          />
        </div>
        <div className="field">
          <InputIcon iconType="lock" />
          <input
            id="password"
            {...register("password")}
            placeholder="Password"
            className="input-field"
            type="password"
            required
          />
        </div>
        <button className="btn" type="submit">
          Login
        </button>
        <a href="#" className="btn-link">
          Forgot your password?
        </a>
      </form>
    </div>
  )
}
