"use client"

import Button from '@/components/Button'
import DropdownFilter from '@/components/DropdownFilter'
import ReviewSection from '@/components/general-sections/ReviewSection'
import LenderInfoCard from '@/components/LenderInfoCard'
import React, { useState } from 'react'
import NavigationBar from '@/components/NavigationBar'
import ReviewProductsSection from '@/components/general-sections/ReviewProductSection'
import Modal from '@/components/Modal'
import Contactus from '@/components/ContactUs'
import { RatingBox } from '@/components/RatingBox'
import AddOpinionButton from '@/components/AddOpinionButton'
import DownloadApplicationSection from '@/components/general-sections/DownloadApplicationSection'

const lenderInfo = {
  name: 'Katarzyna Niedbała',
  email: 'katarzyna.niedbała@gmail.com',
  phone: '601-829-947',
  rating_score: 4.5,
  reviews_count: 35,
  used_leasy_from: 'Styczeń 2025',
  location: 'Poznań, Wielkopolska',
  languages: 'Polski & Angielski',
  number_of_ads_posted: 127,
}

const Review = () => {
    const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className='flex flex-col lg:flex-row px-5 gap-8'>
        <div className='w-full lg:w-[635px]'>
          <LenderInfoCard
            lenderData={lenderInfo}
            showReviewButton={false}
            showShareButton={true}
            className="w-full"
            onMessageClick={() => setShowModal(true)}
            look1={true}
          />
        </div>

        <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <Contactus tematRemoved={true}/>
      </Modal>

        <div className='w-full'>
            <AddOpinionButton/>

          <RatingBox/>

          {/* Review Section */}
          <div>
            <div className='w-full flex justify-end mb-4'>
              <DropdownFilter />
            </div>
            <div className='space-y-4'>
              <ReviewSection children={'Warszawa'} />
              <ReviewSection children={'Zawiercie'} />
              <ReviewSection children={'Poznań'} />
            </div>
            <NavigationBar />
          </div>
        </div>
      </div>

      <div className='pt-12 px-5'>
        <p className='font-bold text-2xl ml-8'>
          Wszystkie ogłoszenia Wypożyczającego
        </p>
        <ReviewProductsSection />
      </div>
      <div>
        <DownloadApplicationSection/>
      </div>
    </>
  )
}

export default Review
