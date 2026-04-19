import React, { useContext, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom'

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext)
  const [wished, setWished] = useState(false)

  return (
    <Link
      onClick={() => scrollTo(0, 0)}
      className='text-gray-700 cursor-pointer group block'
      to={`/product/${id}`}
    >
      {/* Image container */}
      <div className='overflow-hidden relative rounded-sm'>
        <img
          className='w-full group-hover:scale-105 transition-transform duration-500 ease-in-out'
          src={image[0]}
          alt={name}
        />

        {/* Wishlist heart button */}
        <button
          onClick={(e) => { e.preventDefault(); setWished(!wished) }}
          className='absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10'
        >
          <span className={`text-base ${wished ? 'text-red-500' : 'text-gray-400'}`}>
            {wished ? '♥' : '♡'}
          </span>
        </button>

        {/* Quick add bar */}
        <div className='absolute bottom-0 left-0 right-0 bg-black text-white text-xs text-center py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10'>
          + Quick Add
        </div>
      </div>

      {/* Info row */}
      <div className='pt-3 pb-1'>
        <p className='text-sm font-medium truncate'>{name}</p>
        <div className='flex items-center justify-between mt-1'>
          <p className='text-sm font-semibold'>{currency}{price}</p>
          <span className='text-xs text-yellow-500 tracking-tight'>★★★★☆</span>
        </div>
      </div>
    </Link>
  )
}

export default ProductItem
