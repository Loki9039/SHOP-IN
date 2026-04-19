import React, { useState, useEffect } from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  const [text, setText] = useState('')
  const full = 'Latest Arrivals'

  useEffect(() => {
    let i = 0
    setText('')
    const t = setInterval(() => {
      setText(full.slice(0, i + 1))
      i++
      if (i === full.length) clearInterval(t)
    }, 80)
    return () => clearInterval(t)
  }, [])

  return (
    <div className='flex flex-col sm:flex-row border border-gray-400'>
      {/* Hero Left Side */}
      <div className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0'>
        <div className='text-[#414141]'>
          <div className='flex items-center gap-2'>
            <p className='w-8 md:w-11 h-[2px] bg-[#414141]'></p>
            <p className='font-medium text-sm md:text-base tracking-widest'>OUR BESTSELLERS</p>
          </div>
          <h1 className='prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed min-h-[60px]'>
            {text}<span className='animate-pulse'>|</span>
          </h1>
          <div className='flex items-center gap-2 mt-2'>
            <p className='font-semibold text-sm md:text-base tracking-widest'>SHOP NOW</p>
            <p className='w-8 md:w-11 h-[1px] bg-[#414141]'></p>
          </div>
        </div>
      </div>
      {/* Hero Right Side */}
      <img className='w-full sm:w-1/2 object-cover' src={assets.hero_img} alt="SHOP-IN hero" />
    </div>
  )
}

export default Hero
