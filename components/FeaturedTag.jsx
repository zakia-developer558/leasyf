import React from 'react'
import FeaturedIcon from './icons/FeaturedIcon'
function FeaturedTag() {
  return (
    <div className='flex flex-col items-center justify-center gap-2'>
      <FeaturedIcon />
      <span className='text-[13px] font-[700] text-white rounded-[6.4px] w-[98px] h-[19px] bg-[#15A46DB2] flex items-center justify-center'>Wyróżnione</span>
    </div>
  )
}

export default FeaturedTag
