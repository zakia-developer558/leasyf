
'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import toast, { Toaster } from 'react-hot-toast'
import Tabs from '@/components/Tabs'

const Rental = () => {
    const [isLenderDetailsVisible, setIsLenderDetailsVisible] = useState(false)

    // State for API data
    const [adsData, setAdsData] = useState([])
    const [bookingsData, setBookingsData] = useState([]) // ⬅️ New
    const [userData, setUserData] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true)
            setError(null)

            const token = localStorage.getItem('token')
            if (!token) {
                setError('Authentication token not found.')
                toast.error('Brak autoryzacji. Zaloguj się ponownie.')
                setIsLoading(false)
                return
            }

            try {
                // Fetch user ads
                const adsPromise = axios.get(
                    `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/ad/all-user-adds`,
                    { headers: { Authorization: `Bearer ${token}` } }
                )

                // Fetch user bookings
                const bookingsPromise = axios.get(
                    `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/book/owner`,
                    { headers: { Authorization: `Bearer ${token}` } }
                )

                const [adsResponse, bookingsResponse] = await Promise.all([adsPromise, bookingsPromise])

                // Ads data
                if (adsResponse.data?.success) {
                    setAdsData(adsResponse.data.ads || [])
                    if (adsResponse.data.user?.user) {
                        setUserData(adsResponse.data.user.user)
                    }
                } else {
                    throw new Error(adsResponse.data?.message || 'Failed to fetch ads')
                }

                // Bookings data
                if (bookingsResponse.data?.success) {
                    setBookingsData(bookingsResponse.data.bookings || [])
                } else {
                    throw new Error(bookingsResponse.data?.message || 'Failed to fetch bookings')
                }

            } catch (err) {
                console.error('Error fetching data:', err)
                const errMsg =
                    err.response?.data?.message ||
                    err.response?.data?.error ||
                    err.message ||
                    'Wystąpił błąd podczas pobierania danych.'
                setError(errMsg)
                toast.error(errMsg)
            } finally {
                setIsLoading(false)
            }
        }

        fetchData()
    }, [])

    const showLenderDetails = () => {
        window.scrollTo({ top: 0 })
        setIsLenderDetailsVisible(true)
    }

    const hideLenderDetails = () => {
        window.scrollTo({ top: 0 })
        setIsLenderDetailsVisible(false)
    }

    return (
        <div>
            <Toaster position="top-right" />
            {isLoading && <p className="text-center p-4">Ładowanie danych...</p>}
            {error && <p className="text-center p-4 text-red-500">Błąd: {error}</p>}
            {!isLoading && !error && (
                <Tabs
                    data={adsData}
                    user={userData}
                    paymentsData={[]} // Add real payments later
                    loanData={bookingsData} // 👈 Pass bookings here
                    lenderData={{}} // Add lender info if needed
                    LenderDetails={hideLenderDetails}
                />
            )}
        </div>
    )
}

export default Rental













