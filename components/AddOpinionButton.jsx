"use client"
import React, { useState } from 'react'
import AddOpinionModal from './AddOpinionModal'
import Link from 'next/link'

function AddOpinionButton({ lenderData }) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className='flex items-center justify-between mt-10'>
      <span className='text-[24px] font-[700]'>
        {lenderData.reviews_count} Opinii
      </span>
      <button 
        onClick={() => setIsModalOpen(true)}
        className='hover:bg-gray-100 border border-[#111111] rounded-[6px] px-4 py-2 text-[16px] font-[700] h-[54px] w-[148px]'
      >
        Dodaj opinię
      </button>
      <AddOpinionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        item={{
          adId: lenderData.adId,
          właściciel: { name: lenderData.name },
          Produkt: lenderData.productName
        }}
      />
    </div>
  )
}

export default AddOpinionButton