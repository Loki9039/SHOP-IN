import React from 'react'

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

        {/* Brand column */}
        <div>
          <p className='text-2xl font-bold tracking-widest text-black mb-5'>SHOP-IN</p>
          <p className='w-full md:w-2/3 text-gray-600 leading-relaxed'>
            Timeless fashion, crafted for every wardrobe. We bring you curated styles
            from trusted brands — delivered fast, with love.
          </p>
          {/* Social icons */}
          <div className='flex gap-3 mt-6'>
            {['in', 'ig', 'tw', 'yt'].map((s) => (
              <div
                key={s}
                className='w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-xs font-semibold text-gray-600 hover:bg-black hover:text-white hover:border-black transition-all duration-300 cursor-pointer'
              >
                {s}
              </div>
            ))}
          </div>
        </div>

        {/* Company links */}
        <div>
          <p className='text-xl font-medium mb-5'>COMPANY</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li className='hover:text-black cursor-pointer transition-colors duration-200'>Home</li>
            <li className='hover:text-black cursor-pointer transition-colors duration-200'>About us</li>
            <li className='hover:text-black cursor-pointer transition-colors duration-200'>Delivery</li>
            <li className='hover:text-black cursor-pointer transition-colors duration-200'>Privacy policy</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>+91-98765-43210</li>
            <li>support@shop-in.com</li>
            <li className='text-xs text-gray-400 mt-2'>Mon – Sat, 9am – 6pm IST</li>
          </ul>
        </div>

      </div>

      <div>
        <hr />
        <p className='py-5 text-sm text-center text-gray-500'>
          © 2025 SHOP-IN — All Rights Reserved.
        </p>
      </div>
    </div>
  )
}

export default Footer
