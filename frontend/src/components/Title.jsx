import React, { useEffect, useRef, useState } from 'react'

const Title = ({ text1, text2 }) => {
  const ref = useRef()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.4 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} className='inline-flex gap-2 items-center mb-3'>
      <p className='text-gray-500'>
        {text1}{' '}
        <span className='text-gray-700 font-medium'>{text2}</span>
      </p>
      <div
        className='h-[2px] bg-gray-700 transition-all duration-700 ease-out'
        style={{ width: visible ? '3rem' : '0px' }}
      />
    </div>
  )
}

export default Title
