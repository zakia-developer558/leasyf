"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import axios from "axios"
import toast, { Toaster } from "react-hot-toast"

import Button from "@/components/Button"
import FormInput from "@/components/FormInput"
import FormLabel from "@/components/FormLabel"
import Card from "@/components/Card"
import FormTitle from "@/components/FormTitle"

const SetNewPassword = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [token, setToken] = useState("")

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  // Extract token from URL on component mount
  useEffect(() => {
    const tokenFromUrl = searchParams.get("token")
    if (tokenFromUrl) {
      setToken(tokenFromUrl)
    } else {
      setError("Brak tokenu resetowania hasła w adresie URL.")
    }
  }, [searchParams])

  const onFieldChange = (fieldName, newValue) => {
    setFormData((prevData) => ({ ...prevData, [fieldName]: newValue }))
    // Clear error when user types
    if (error) setError("")
  }

  const onFormSubmit = async (e) => {
    e.preventDefault()

    const { password, confirmPassword } = formData

    if (!password || !confirmPassword || isSubmitting) return

    if (password !== confirmPassword) {
      setError("Hasła nie są takie same.")
      return
    }

    if (!token) {
      setError("Brak tokenu resetowania hasła.")
      return
    }

    setError("")
    setIsSubmitting(true)

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/auth/reset-password`, {
        token: token,
        newPassword: password,
      })

      // Handle success
      setSuccess(true)
      toast.success(response.data.message || "Hasło zostało pomyślnie zresetowane.")
      setFormData({ password: "", confirmPassword: "" })

      // Redirect after 4 seconds
      setTimeout(() => {
        router.push("/login")
      }, 4000)
    } catch (error) {
      console.error("Password reset error:", error)

      // Handle error
      const errorMessage = error.response?.data?.message || "Wystąpił błąd podczas resetowania hasła."
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setIsSubmitting(false)
    }
  }

  const isDisabled = !formData.password || !formData.confirmPassword || isSubmitting || !token

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          success: {
            style: {
              background: 'green',
              color: 'white',
              fontWeight: 'bold',
            },
          },
        }}
      />
      <form onSubmit={onFormSubmit} className="mt-8">
        <div className="px-4">
          <Card className="max-w-[600px] mx-auto mt-11 pt-6 pb-9 px-24 max-620:px-4 max-620:pt-3 max-620:pb-5 max-620:mt-5">
            <FormTitle>USTAW NOWE HASŁO</FormTitle>
            <p className="text-[17px] text-darkSlateGray mt-5 text-left">
              Wpisz nowe hasło, aby uzyskać dostęp do konta.
            </p>
            {success && (
              <div className="bg-lime-100 border border-lime-300 text-lime-800 px-5 py-4 rounded-lg mt-6 text-sm leading-snug shadow-sm">
                Nowe hasło zostało ustawione. Za chwilę nastąpi przekierowanie na stronę logowania.
              </div>
            )}

            {/* Nowe hasło */}
            <div className="pt-5">
              <FormLabel htmlFor="password">Nowe hasło</FormLabel>
              <div className="relative">
                <FormInput
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => onFieldChange("password", e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:underline"
                >
                  {showPassword ? "Ukryj" : "Pokaż"}
                </button>
              </div>
            </div>

            {/* Potwierdzenie hasła */}
            <div className="pt-5">
              <FormLabel htmlFor="confirmPassword">Potwierdź hasło</FormLabel>
              <div className="relative">
                <FormInput
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={(e) => onFieldChange("confirmPassword", e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:underline"
                >
                  {showConfirmPassword ? "Ukryj" : "Pokaż"}
                </button>
              </div>
            </div>

            {/* Błąd */}
            {error && <p className="text-red-600 text-sm mt-3 font-medium">{error}</p>}

            {/* Przycisk */}
            <Button
              className={`w-full mt-6 ${
                isDisabled ? "bg-gray-400 text-white cursor-not-allowed hover:bg-gray-400" : ""
              }`}
              disabled={isDisabled}
            >
              {isSubmitting ? "Ustawianie hasła..." : "Ustaw nowe hasło"}
            </Button>
          </Card>
        </div>
      </form>
    </>
  )
}

export default SetNewPassword
