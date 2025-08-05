"use client"
import { useState } from "react"
import axios from "axios"
import toast, { Toaster } from "react-hot-toast"
import Button from "@/components/Button"
import FormInput from "@/components/FormInput"
import FormLabel from "@/components/FormLabel"
import Card from "@/components/Card"
import FormTitle from "@/components/FormTitle"

const RestorePassword = () => {
  const [formData, setFormData] = useState({
    email: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const onFieldChange = (fieldName, newValue) => {
    setFormData((prevData) => ({ ...prevData, [fieldName]: newValue }))
    if (error) setError("")
  }

  const onFormSubmit = async (e) => {
    e.preventDefault()

    if (!formData.email || isSubmitting) return

    setIsSubmitting(true)
    setError("")

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/auth/forget-password`, {
        email: formData.email,
      })

      // Show success message
      toast.success(
        response.data.message || "If an account with that email exists, a password reset link has been sent",
      )

      // Clear the form
      setFormData({ email: "" })

      // Keep the "Check your email" message for 15 seconds
      setTimeout(() => {
        setIsSubmitting(false)
      }, 15000)
    } catch (error) {
      console.error("Forgot password error:", error)

      // Show error message
      toast.error(
        error.response?.data?.message || "Wystąpił błąd podczas wysyłania linku resetującego hasło. Spróbuj ponownie.",
      )

      setIsSubmitting(false)
    }
  }

  const isDisabled = !formData.email || isSubmitting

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
            <FormTitle>ODZYSKAJ HASŁO</FormTitle>
            <p className="text-[17px] text-darkSlateGray mt-5 text-left">
              Wprowadź swój adres e-mail, aby odzyskać konto.
            </p>
            <div className="pt-5">
              <FormLabel htmlFor="email">Email</FormLabel>
              <FormInput
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => onFieldChange("email", e.target.value)}
              />
              {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
              <Button
                className={`w-full mt-5 ${
                  isDisabled ? "bg-gray-400 text-white cursor-not-allowed hover:bg-gray-400" : ""
                }`}
                disabled={isDisabled}
              >
                {isSubmitting ? "Sprawdź skrzynkę e-mail" : "Wyślij e-mail"}
              </Button>
            </div>
          </Card>
        </div>
      </form>
    </>
  )
}

export default RestorePassword
