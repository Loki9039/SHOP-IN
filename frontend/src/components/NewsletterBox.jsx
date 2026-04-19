import React, { useState } from 'react'

const NewsletterBox = () => {
  const [done, setDone] = useState(false)
  const [email, setEmail] = useState('')

  const launchConfetti = () => {
    // Simple CSS confetti using DOM elements (no npm needed)
    const colors = ['#f43f5e', '#facc15', '#34d399', '#60a5fa', '#a78bfa']
    for (let i = 0; i < 80; i++) {
      const el = document.createElement('div')
      el.style.cssText = `
        position: fixed;
        top: 60%;
        left: ${Math.random() * 100}vw;
        width: ${6 + Math.random() * 6}px;
        height: ${6 + Math.random() * 6}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        pointer-events: none;
        z-index: 9999;
        animation: confetti-fall ${1 + Math.random() * 1.5}s ease-out forwards;
        transform: rotate(${Math.random() * 360}deg);
      `
      document.body.appendChild(el)
      setTimeout(() => el.remove(), 2500)
    }
  }

  const onSubmitHandler = (e) => {
    e.preventDefault()
    launchConfetti()
    setDone(true)
  }

  if (done) {
    return (
      <div className='text-center py-16'>
        <p className='text-2xl font-medium text-gray-800 mb-2'>🎉 You're in!</p>
        <p className='text-gray-500 text-sm'>Check your inbox — your 20% off code is on its way.</p>
      </div>
    )
  }

  return (
    <div className='text-center'>
      <p className='text-2xl font-medium text-gray-800'>Subscribe now & get 20% off</p>
      <p className='text-gray-400 mt-3 text-sm'>
        Join 10,000+ shoppers. No spam, ever. Unsubscribe any time.
      </p>
      <form
        onSubmit={onSubmitHandler}
        className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border border-gray-300 rounded-full overflow-hidden pl-5 focus-within:border-gray-600 transition-colors duration-300'
      >
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className='w-full outline-none text-sm bg-transparent py-3'
          type='email'
          placeholder='Your email address'
          required
        />
        <button
          type='submit'
          className='bg-black text-white text-xs px-8 py-4 rounded-full hover:bg-gray-800 transition-colors duration-300 whitespace-nowrap'
        >
          Subscribe →
        </button>
      </form>
    </div>
  )
}

export default NewsletterBox
