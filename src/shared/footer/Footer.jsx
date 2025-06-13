import Stream from '@/components/icons/Stream'
import Tiktok from '@/components/icons/Tiktok'
import Twitter from '@/components/icons/Twitter'
import React from 'react'

const Footer = () => {
  return (
    <div className=' flex flex-col  '>
      <div className=' md:py-[136px] py-20 md:px-[140px] px-10 flex flex-col gap-[64px] border-[1px] border-[rgba(204,204,204,0.72)] items-center justify-center text-center'>
        <div className=' px-7 py-[6px] border-[1px] border-white text-[32px] font-[800] uppercase text-white rounded-[2px]'>
       Find US On
        </div>

        <div className=' flex items-center gap-[64px] px-4 xxs:flex-nowrap flex-wrap justify-center'>
          <span className=' bg-white p-6 rounded-[2px] flex justify-center items-center'><Twitter/></span>
          <span className=' bg-white p-6 rounded-[2px] flex justify-center items-center'><Tiktok/></span>
          <span className=' bg-white p-6 rounded-[2px] flex justify-center items-center'><Stream/></span>

        </div>


      </div>

      <div className=' md:px-[140px] px-10 flex xxs:justify-between justify-between xxs:flex-nowrap flex-wrap xxs:text-start text-center items-center gap-6 py-5'>
        <p className='text-black  font-[800] text-base text-center'>©PYRO Studios 2025</p>
        <p className='text-black  font-[800] text-base text-center'>Pole Assassinz</p>
        <p className='text-black  font-[800] text-base text-center'>Privacy & Policy</p>

      </div>

    </div>
  )
}

export default Footer