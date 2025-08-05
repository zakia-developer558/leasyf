"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Card from "@/components/Card"
import FormTitle from "@/components/FormTitle"
import Button from "@/components/Button"
import LoginForm from "@/components/LoginForm"
import FacebookIcon from "@/components/icons/FacebookIcon"
import GoogleIcon from "@/assets/google.png"
import Cookies from "js-cookie"

const LoginPage = () => {
  const router = useRouter()
  const [showMessage, setShowMessage] = useState(false)

  useEffect(() => {
    // Check if user is already authenticated (this is a fallback check)
    // The middleware should handle most redirects before reaching this page
    const token = Cookies.get("token")
    if (token) {
      setShowMessage(true)
      const timer = setTimeout(() => {
        router.push("/dashboard")
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [router])

  if (showMessage) {
    return (
      <div className="px-4">
        <Card className="max-w-[600px] mx-auto mt-11 pt-6 pb-9 px-24 max-620:px-4 max-620:pt-3 max-620:pb-5 max-620:mt-5">
          <div className="text-center">
            <FormTitle>Jesteś już zalogowany</FormTitle>
            <p className="mt-3 text-darkSlateGray">Przekierowujemy Cię do panelu głównego...</p>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="px-4">
      <Card className="max-w-[600px] mx-auto mt-11 pt-6 pb-9 px-24 max-620:px-4 max-620:pt-3 max-620:pb-5 max-620:mt-5">
        <FormTitle>Zaloguj się</FormTitle>

        <p className="mt-3 text-darkSlateGray">Witaj ponownie. Wprowadź dane do logowania.</p>

        <LoginForm />

        <div
          className="relative mt-8 flex justify-center items-center 
          before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-full before:h-[1px] before:bg-brightGray"
        >
          <span className="relative z-10 px-5 block bg-white">lub</span>
        </div>

        <div className="mt-8 space-y-3">
          <Button variant="bordered" className="w-full">
            <FacebookIcon /> Zaloguj się z Facebook
          </Button>

          <Button variant="bordered" className="w-full">
            <Image src={GoogleIcon || "/placeholder.svg"} width={27} height={27} alt="Google" /> Zaloguj się z Google
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default LoginPage
