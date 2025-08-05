'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import axios from 'axios'

export default function VerifyEmail() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const token = searchParams.get('token')

  const [status, setStatus] = useState('loading')
  const [message, setMessage] = useState('Verifying your email...')

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/auth/verify-email?token=${token}`
        )

        if (res.data.success && res.data.user?.emailVerified) {
          setStatus('success')
          setMessage(`Hi ${res.data.user.first_name}, your email has been verified successfully! 🎉`)

          // Redirect after 3 seconds
          setTimeout(() => {
            router.push('/login')
          }, 3000)
        } else {
          setStatus('error')
          setMessage('Something went wrong. Please try again or request a new link.')
        }
      } catch (err) {
        setStatus('error')
        setMessage('Invalid or expired token. Please request a new email verification link.')
      }
    }

    if (token) {
      verify()
    } else {
      setStatus('error')
      setMessage('No token provided in the URL.')
    }
  }, [token, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-lg shadow-md text-center w-full max-w-md">
        {status === 'loading' && (
          <div className="flex justify-center items-center mb-4">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {status === 'success' && (
          <h2 className="text-2xl font-semibold text-green-600 mb-2">✅ Email Verified</h2>
        )}
        {status === 'error' && (
          <h2 className="text-2xl font-semibold text-red-600 mb-2">❌ Verification Failed</h2>
        )}

        <p className="text-gray-700">{message}</p>

        {status === 'success' && (
          <p className="text-sm text-gray-500 mt-3">Redirecting to login...</p>
        )}
      </div>
    </div>
  )
}
