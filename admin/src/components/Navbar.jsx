import React from 'react'
import {assets} from '../assets/assets'

export default function Navbar({setToken}) {
  return (
    <div className='flex items-center justify-between py-2 px-[4%] '>
      <img src={assets.logo} alt="Logo" className='w-[max(10%,80px)]'/>
      <button className='bg-gray-600 text-white py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm' onClick={()=>setToken("")}>Logout</button>
    </div>
  )
}
