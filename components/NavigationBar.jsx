import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import ArrowRight from "@/assets/arrow-right.png";
import ArrowLeft from "@/assets/arrow-left.png";

const NavigationBar = () => {
  return (
    <div className='flex justify-between'>
                    <Link href="#" className='flex justify-between items-center gap-2'>
                        <Image src={ArrowLeft} height={25} width={25} alt="ArrowLeft" />Poprzednia
                    </Link>

                    <Link href="#" className='flex justify-between items-center gap-2'>
                        Następna<Image src={ArrowRight} height={25} width={25} alt="ArrowRight"/>
                    </Link>
                </div>
  )
}

export default NavigationBar