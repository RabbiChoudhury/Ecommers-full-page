import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

export default function About() {
  return (
    <div >
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={"ABOUT"} text2={"US"}/>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
         <img src={assets.about_img} alt="" className='w-full md:max-w-[450px]'/>
         <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem, incidunt. Adipisci qui rem iusto illo obcaecati sit ipsa excepturi officia!</p>
         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt dicta doloremque qui consequatur! Culpa vitae praesentium et necessitatibus impedit at voluptatibus expedita quaerat temporibus sunt?</p>
         <b className='text-gray-800'>Our Mission</b>
         <p>Our mission at Forever is to empower customers with choice, convenience and confidence. We're dedicated to providing shopping experience that exceeds expectations, from browsing and ordering to delivery and beyond</p>
         </div>
      </div>
      <div className='text-xl py-4'>
         <Title text1={"WHY"} text2={"CHOOSE US"}/>
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20 '>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, soluta.</p>
        </div>
         <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, soluta.</p>
        </div>
         <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, soluta.</p>
        </div>
      </div>
      <NewsletterBox/>
      
    </div>
  )
}
