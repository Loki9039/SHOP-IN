import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="About SHOP-IN" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>
            SHOP-IN was born out of a passion for style and a desire to make fashion effortlessly
            accessible. Our journey began with one simple idea: to build a destination where customers
            discover, explore, and shop a curated range of products — all from the comfort of their home.
          </p>
          <p>
            Since launch, we've worked hard to bring together high-quality clothing and accessories from
            trusted brands and suppliers — covering everything from everyday essentials to statement pieces
            for every season.
          </p>
          <b className='text-gray-800'>Our Mission</b>
          <p>
            At SHOP-IN, we're on a mission to empower every shopper with choice, convenience, and
            confidence. From browsing to checkout to delivery — we're committed to an experience
            that feels effortless every step of the way.
          </p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>
            Every product on SHOP-IN is carefully reviewed to meet our standards — so you only ever receive the best.
          </p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>
            Browse, filter, and checkout in minutes. We've built SHOP-IN to make shopping feel fast and intuitive.
          </p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Support:</b>
          <p className='text-gray-600'>
            Our team is available 6 days a week to help with orders, returns, and anything in between.
          </p>
        </div>
      </div>

      <NewsletterBox />

    </div>
  )
}

export default About
