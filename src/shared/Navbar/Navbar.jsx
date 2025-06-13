import React from 'react'
import logo from "@/assets/logo.png"

const Navbar = () => {
  return (
    <div className=' md:px-[140px] px-10 bg-[#DA347C] py-5 border-[1px] border-[rgba(255,105,180,0.20)]  z-50 w-full flex justify-between gap-5 items-center'>

      <p className=' text-base uppercase text-white font-[800]'>CREATOR</p>
      <img src={logo} alt="logo" className='w-10 h-10' />
    
      <p className=' text-base uppercase text-white font-[800]'>About</p>
    </div>
  )
}

export default Navbar