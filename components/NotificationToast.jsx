'use client'

import { useEffect } from "react"
import { Bell } from "lucide-react"
import { useRouter } from "next/navigation"

const NotificationToast = ({ message, onClose }) => {
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, 4000)

    return () => clearTimeout(timer)
  }, [onClose])

  const handleClick = () => {
    onClose()
    router.push('/dashboard/notifications')
  }

  return (
    <div
      onClick={handleClick}
      className="fixed top-20 right-6 z-50 bg-white shadow-xl rounded-lg border px-4 py-3 flex items-center gap-3 animate-fade-in-up cursor-pointer hover:bg-gray-50 transition"
    >
      <Bell size={18} className="text-yellow-500" />
      <p className="text-sm text-gray-800">{message}</p>
    </div>
  )
}

export default NotificationToast
