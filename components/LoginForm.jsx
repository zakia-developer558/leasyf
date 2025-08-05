"use client"

import { useState } from "react"
import axios from "axios"
import toast, { Toaster } from "react-hot-toast"
import FormInput from "@/components/FormInput"
import FormLabel from "@/components/FormLabel"
import FormAgreementCheckbox from "@/components/FormAgreementCheckbox"
import Link from "next/link"
import Button from "@/components/Button"
import { useRouter } from "next/navigation"
import Cookies from "js-cookie"

const LoginForm = () => {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberData: false,
  })

  const onFieldChange = (fieldName, newValue) => {
    setFormData((prevData) => ({ ...prevData, [fieldName]: newValue }))
  }

  const onFormSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/auth/login`, {
        email: formData.email,
        password: formData.password,
      })

      // Handle successful login
      if (response.status === 200) {
        const { token, user } = response.data

        // Save token and user data to localStorage
        localStorage.setItem("token", token)
        localStorage.setItem("user", JSON.stringify(user))

        // Also set the token as a cookie for middleware authentication
        Cookies.set("token", token, { expires: formData.rememberData ? 30 : 1 })

        // Show success toast
        toast.success("Zalogowano pomyślnie!")

        // Redirect to dashboard after successful login
        setTimeout(() => {
          router.push("/dashboard")
        }, 1000)
      }
    } catch (error) {
      // Handle different error scenarios
      if (error.response) {
        const { status, data } = error.response

        if (status === 403 && data.code === "email_unverified") {
          toast.error("Email nie został zweryfikowany")
        } else if (status === 401 && data.code === "authentication_error") {
          toast.error("Nieprawidłowy email lub hasło")
        } else if (status === 403 && data.code === "account_locked") {
          toast.error("Konto zablokowane. Spróbuj ponownie za 15–20 minut.")
        } else {
          toast.error("Wystąpił błąd podczas logowania")
        }
      } else {
        toast.error("Nie można połączyć się z serwerem")
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={onFormSubmit} className="mt-8">
      <Toaster position="top-right" />
      <div className="space-y-4">
        <div className="space-y-[6px]">
          <FormLabel htmlFor="email">Email</FormLabel>
          <FormInput
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => onFieldChange("email", e.target.value)}
            required
          />
        </div>

        <div className="space-y-[6px]">
          <FormLabel htmlFor="password">Hasło</FormLabel>
          <FormInput
            id="password"
            type="password"
            value={formData.password}
            onChange={(e) => onFieldChange("password", e.target.value)}
            required
          />
        </div>

        <div className="flex justify-between items-end gap-4">
          <FormAgreementCheckbox
            checked={formData.rememberData}
            name="remember-data"
            label="Zapamiętaj"
            onChange={(e) => onFieldChange("rememberData", e.target.checked)}
          />

          <Link
            href="/forgot-password"
            className="text-sm text-chineseBlack font-bold hover:opacity-60 underline transform transition duration-300 ease-out"
          >
            Nie pamiętasz hasła?
          </Link>
        </div>
      </div>

      <Button className="w-full mt-7" type="submit" disabled={isLoading}>
        {isLoading ? "Logowanie..." : "Zaloguj"}
      </Button>

      <p className="mt-1.5 text-sm text-darkSlateGray font-bold">
        Nie masz jeszcze konta?
        <Link
          href="/register"
          className="ml-1 text-chineseBlack hover:opacity-60 underline transform transition duration-300 ease-out"
        >
          Zarejestruj się
        </Link>
        .
      </p>
    </form>
  )
}

export default LoginForm
