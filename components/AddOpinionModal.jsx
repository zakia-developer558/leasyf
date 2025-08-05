"use client"
import React, { useState, useEffect } from 'react'

const AddOpinionModal = ({ isOpen, onClose, item }) => {
  const [ownerRating, setOwnerRating] = useState(0)
  const [productRating, setProductRating] = useState(0)
  const [ownerOpinion, setOwnerOpinion] = useState('')
  const [productOpinion, setProductOpinion] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [token, setToken] = useState(null)
  const [isSuccess, setIsSuccess] = useState(false)

  useEffect(() => {
    const storedToken = localStorage.getItem('token')
    setToken(storedToken)
  }, [])

  if (!isOpen) return null

  const handleSubmit = async () => {
    if (!ownerOpinion && !productOpinion) {
      setError('Please add at least one opinion')
      return
    }

    setIsSubmitting(true)
    setError(null)
    setIsSuccess(false)

    try {
      if (!token) {
        throw new Error('You need to be logged in to add a review')
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/review/leave-review/${item.adId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          adRating: productRating,
          adComment: productOpinion,
          ownerRating: ownerRating,
          ownerComment: ownerOpinion
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Failed to submit review')
      }

      // Show success message
      setIsSuccess(true)
      
      // Reset form
      setOwnerRating(0)
      setProductRating(0)
      setOwnerOpinion('')
      setProductOpinion('')

      // Close modal after 2 seconds
      setTimeout(() => {
        onClose()
        setIsSuccess(false)
      }, 2000)

    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white p-6 rounded-lg w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        {isSuccess ? (
          <div className="text-center py-8">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
              <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">Review Submitted!</h3>
            <p className="text-sm text-gray-500">Thank you for your feedback.</p>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Add Review</h2>
              <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                &times;
              </button>
            </div>

            {!token && (
              <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-4">
                <p>You need to be logged in to submit a review</p>
              </div>
            )}

            {error && (
              <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4">
                {error}
              </div>
            )}

            <div className="mb-6">
              <h3 className="font-medium mb-2">Review for owner: {item.właściciel.name}</h3>
              <div className="flex items-center mb-3">
                <span className="mr-2">Rating:</span>
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    onClick={() => setOwnerRating(star)}
                    className={`text-2xl mx-1 ${ownerRating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                  >
                    ★
                  </button>
                ))}
              </div>
              <textarea
                className="w-full p-3 border rounded-lg mb-4"
                placeholder="Your review about the owner..."
                rows="4"
                value={ownerOpinion}
                onChange={(e) => setOwnerOpinion(e.target.value)}
              />
            </div>

            <div className="mb-6">
              <h3 className="font-medium mb-2">Review for product: {item.Produkt}</h3>
              <div className="flex items-center mb-3">
                <span className="mr-2">Rating:</span>
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    onClick={() => setProductRating(star)}
                    className={`text-2xl mx-1 ${productRating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                  >
                    ★
                  </button>
                ))}
              </div>
              <textarea
                className="w-full p-3 border rounded-lg mb-4"
                placeholder="Your review about the product..."
                rows="4"
                value={productOpinion}
                onChange={(e) => setProductOpinion(e.target.value)}
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !token}
              className={`w-full py-2 px-4 rounded-lg font-medium ${
                isSubmitting || !token
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default AddOpinionModal