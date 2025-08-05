import Categories from '@/components/Categories'
import FooterBanner from '@/components/FooterBanner'
import SectionTitle from '@/components/pages/SectionTitle'
import React from 'react'

const Category = () => {
  return (
    <section className="px-7 py-8 flex flex-col max-620:px-4">
      <SectionTitle>Główne kategorie</SectionTitle>
      <p className="mt-2 text-raisinBlack capitalize">
        Przeglądaj naszą szeroką ofertę sprzętu z różnych kategorii
      </p>
      <Categories/>
      <div className='pt-36'>
        <FooterBanner/>
      </div>
      </section>
  )
}

export default Category
