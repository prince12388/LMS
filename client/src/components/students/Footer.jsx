import React from 'react'
import { assets } from '../../assets/assets'

function Footer() {
  return (
  <footer className='bg-gradient-to-b from-white to-cyan-100/70 md:px-36 text-left w-full md-10 transition-all duration-300 shadow-2xl rounded-t-3xl border-t border-cyan-100/40'>
  <div className='flex flex-col md:flex-row items-start px-8 md:px-0 justify-center gap-10 md:gap-32 py-12 border-b border-white/20'>
  <div className='flex flex-col md:items-start items-center w-full rounded-xl bg-gray-800/40 p-6 shadow-lg'>
          <img src={assets.logo_dark} alt="logo"/>
          <p className='mt-6 text-center md:text-left text-sm text-white/80'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Loren Ipsum has been the industry's standard dummy text.</p>
        </div>
  <div className='flex flex-col md:items-start items-center w-full rounded-xl bg-gray-800/40 p-6 shadow-lg'>
          <h2 className='font-semibold text-white md-5'>Company</h2>
          <ul className='flex md:flex-col w-full justify-between text-sm text-white/80 md:space-y-2'>
            <li><a href="#">Home</a></li>
             <li><a href="#">About us</a></li>
              <li><a href="#">Contact us</a></li>
               <li><a href="#">Privacy policy</a></li>
          </ul>
        </div>
  <div className='hidden md:flex flex-col items-start w-full rounded-xl bg-gray-800/40 p-6 shadow-lg'>
          <h2 className='font-semibold text-white mb-5'>Subscribe to our newsletter</h2>
          <p className='text-sm text-white/80'>The latest news,articles,and resouces,sent to your inbox weekly.</p>
          <div className='flex items-center gap-2 pt-4'>
            <input type="email" placeholder='Enter your email'
            className='border border-gray-500/30 bg-gray-800 text-gray-500 placeholder-gray-500 outline-none w-64 h-9 rounded px-2 text-sm'/>
            <button className='bg-blue-600 w-24 h-9 text-white rounded'>Subscribe</button>
          </div>

        </div>
      </div>
  <p className='py-6 text-center text-xs md:text-sm text-white/80 transition-colors duration-300 hover:text-white cursor-pointer tracking-wide'>Copyright 2025 @ Great. All Rights Reserved</p>
      
    </footer>
  )
}

export default Footer
