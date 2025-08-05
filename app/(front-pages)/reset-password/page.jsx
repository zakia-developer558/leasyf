import { Suspense } from "react"
import SetNewPassword from "../../../components/SetNewPassword"

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div>Ładowanie...</div>}>
      <SetNewPassword />
    </Suspense>
  )
}
