import React from 'react'
import PoleImage from "@/assets/Image.png"

const Pole = () => {
  return (
    <div className=' max-w-[1000px] mx-auto  md:min-h-[600px] pt-20 md:pb-[136px] pb-6'>

        <img src={PoleImage} alt='pole' className=' w-full h-full object-cover' />
    </div>
  )
}

export default Pole