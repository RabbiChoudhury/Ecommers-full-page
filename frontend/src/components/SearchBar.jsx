import React, { useEffect } from 'react'
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
export default function SearchBar() {

    const {search,setSearch,showSearch,setShowSearch}=useContext(ShopContext)
    const [visible, setVisible] = useState(false)
    const location = useLocation()
    useEffect(()=>{
        if(location.pathname.includes('collection')){
           setVisible(true);
        }else{
            setVisible(false)
          
        }
    }, [location])

  return showSearch && visible?(
    <div className='border-t border-b bg-gray-50 text-center'>
      <div className='inline-flex items-center justify-center border border-gray-400 px-5 my-5 mx-3 rounded-full w-3/4 sm:w-1/2'>
      <input type="text" name="" id="" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder='Search'className='flex-1 outline-none  bg-inherit text-sm'/>
        <img src={assets.search_icon} alt="search" className='w-4' />

      </div>
      <img src={assets.cross_icon} alt="close" onClick={()=>setShowSearch(false)} className='inline w-3 cursor-pointer' />
    </div>
  ):null
}
