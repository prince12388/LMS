import React from 'react'
import { assets, dummyTestimonial } from '../../assets/assets'

function TestimonialsSection() {
  return (
    <>
    <div className='pby-16 md:px-40 px-8 text-center space-y-4'>
      
      <h2 className='text-3xl font-medium text-gray-800'>
        Testimonials
      </h2>
      <p className='md:text-base  text-gray-500 mt-3'>Hear from our learners as they share their journey of transformation ,success, and how our <br/>courses have impacted their lives.<br/> Their stories inspire and motivate us to continue delivering <br/>excellence in education.
      </p>
  <div className='flex flex-wrap justify-center items-center gap-8 mt-14'>
        {dummyTestimonial.map((Testimonials,index)=>(
          <div key={index} className='text-sm text-left border border-gray-300 pb-6 rounded-2xl bg-white shadow-lg overflow-hidden flex flex-col items-center w-full max-w-xs'>
              <div className='w-full flex items-center gap-4 px-5 py-4 bg-gray-500/10 rounded-t-2xl'>
                <img className='h-12 w-12 rounded-full' src={Testimonials.image} alt={Testimonials.name}/>
                <div>
                  <h1 className='text-lg font-medium text-gray-800'>{Testimonials.name}</h1>
                    <p className='text-gray-800/80'>{Testimonials.role}</p>
                   
                </div>
              
              
          </div>
           <div className='p-5 pb-7'>
               <div className='flex gap-0.5 '>
                {[...Array(5)].map((_, i)=>(<img className='h-5' key={i} src={i < Math.floor
                (Testimonials.rating) ? assets.star : assets.star_blank} alt='star'/>
                ))}
               </div> 
               <p className='text-gray-500 mt-5'>{Testimonials.feedback}</p>
          </div>
          <a href="#" className='text-blue-500 underline px-5'>Read More</a>
          </div>
          
        ))}
       </div>
      
    </div>
    </>
  )
}

export default TestimonialsSection
