import "./SignUp.css"
import { useForm, type SubmitHandler } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import InputWithIcon from "../../components/InputWithIcon/InputWithIcon"

interface ISignUpForm {
  email: string
  first_name: string
  last_name: string
  password: string
  password_confirm: string
}

export default function SignUpPage() {
  const auth = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, touchedFields },
  } = useForm<ISignUpForm>({ mode: "onTouched" })

  if (auth.user) {
    navigate("/", { replace: true })
    return null
  }

  const onSubmit: SubmitHandler<ISignUpForm> = (data) => {
    console.log(data)
    if (data.password !== data.password_confirm) {
      // You could use setError here too if needed
      alert("Passwords do not match")
      return
    }

    // Replace this with your sign-up logic
    auth.signup?.({
      email: data.email,
      password: data.password,
      first_name: data.first_name,
      last_name: data.last_name,
    })
  }

  return (
    <div className="sign-up-page">
      <h4 className="title">Sign Up</h4>
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputWithIcon
          iconType="email"
          type="email"
          id="email"
          placeholder="Email"
          register={register("email", { required: "This field is required." })}
          error={errors.email}
          touched={touchedFields.email}
        />
        <InputWithIcon
          iconType="other"
          type="text"
          id="first_name"
          placeholder="First Name"
          register={register("first_name", {
            required: "This field is required.",
          })}
          error={errors.first_name}
          touched={touchedFields.first_name}
        />
        <InputWithIcon
          iconType="other"
          type="text"
          id="last_name"
          placeholder="Last Name"
          register={register("last_name", {
            required: "This field is required.",
          })}
          error={errors.last_name}
          touched={touchedFields.last_name}
        />
        <InputWithIcon
          iconType="password"
          type="password"
          id="password"
          placeholder="Password"
          register={register("password", {
            required: "This field is required.",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters long.",
            },
            maxLength: {
              value: 20,
              message: "Password must not exceed 20 characters.",
            },
          })}
          error={errors.password}
          touched={touchedFields.password}
        />
        <InputWithIcon
          iconType="password"
          type="password"
          id="password_confirm"
          placeholder="Confirm Password"
          register={register("password_confirm", {
            required: "This field is required.",
            validate: (value) =>
              value === watch("password") || "Passwords do not match.",
          })}
          error={errors.password_confirm}
          touched={touchedFields.password_confirm}
        />
        <button className="btn" type="submit">
          Sign Up
        </button>
      </form>
    </div>
  )
}
