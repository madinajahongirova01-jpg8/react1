import React from 'react'
import imgg from "../../img/Icon.png"; 

function Section7() {
  return (
    <div className='bg-[#1A1A1A]'>
        <div className='flex  items-center justify-center pt-[100px]'>
        <div className=' flex flex-col gap-[20px]'>
          <p className='text-[40px] w-[550px] text-[white] font-medium'>Our  <span className='text-[#CAFF33] font-medium'> Testimonials</span></p>
          <p className='text-[20px] w-[750px] text-[white] font-normal'>Discover a range of comprehensive and customizable banking products at YourBank, designed to suit your unique financial needs and aspirations</p>
        </div>
        <button className='bg-[#CAFF33] text-[#1A1A1A] w-[200px]  rounded-[20px] text-[15px] p-[10px]'>For Individuals</button>
        <button className='bg-[#262626] text-[#ffffff] w-[200px] rounded-[20px] text-[15px] p-[10px]'>For Businesses</button>
      </div>
      <div className='flex  justify-center items-center gap-4 mt-[50px]'>
       <div className="bg-[#1A1A1A] p-10   max-w-[564px] flex flex-col items-center text-center">
      <div className="mb-6">
        <img 
          src={imgg} 
          alt="" 
          className="w-10 h-10 object-contain" />
      </div>
      <p className="text-white text-[16px] font-normal w-[404px] mb-8">
        I recently started my own business, and YourBank has been instrumental in helping me set up my business accounts and secure the financing I needed. Their expert guidance and tailored solutions have been invaluable.
      </p>
      <p className="text-[#CAFF33] text-[18px] font-medium">
        John D
      </p>
    </div>
       <div className="bg-[#1A1A1A] p-10   max-w-[564px] flex flex-col items-center text-center">
      <div className="mb-6">
        <img 
          src={imgg} 
          alt="" 
          className="w-10 h-10 object-contain" />
      </div>
      <p className="text-white text-[16px] font-normal w-[404px] mb-8">
        I recently started my own business, and YourBank has been instrumental in helping me set up my business accounts and secure the financing I needed. Their expert guidance and tailored solutions have been invaluable.
      </p>
      <p className="text-[#CAFF33] text-[18px] font-medium">
        John D
      </p>
    </div>
       <div className="bg-[#1A1A1A] p-10   max-w-[564px] flex flex-col items-center text-center">
      <div className="mb-6">
        <img 
          src={imgg} 
          alt="" 
          className="w-10 h-10 object-contain" />
      </div>
      <p className="text-white text-[16px] font-normal w-[404px] mb-8">
        I recently started my own business, and YourBank has been instrumental in helping me set up my business accounts and secure the financing I needed. Their expert guidance and tailored solutions have been invaluable.
      </p>
      <p className="text-[#CAFF33] text-[18px] font-medium">
        John D
      </p>
    </div>
    </div>
      <div className="bg-[#262626] p-12 rounded-2xl border border-[#262626] flex flex-col lg:flex-row items-center justify-between gap-8 max-w-7xl mx-auto mt-[100px] ">
      
      <div className="max-w-3xl">
        <h2 className="text-white text-[32px] font-medium mb-4 ">
          Start your financial journey with <span className="text-[#CAFF33]">YourBank today!</span>
        </h2>
        
        <p className="text-[#B3B3B3] text-[16px] font-normal leading-relaxed">
          Ready to take control of your finances? Join YourBank now, and let us help you achieve your financial goals with our tailored solutions and exceptional customer service
        </p>
      </div>

      <button className="bg-[#CAFF33] text-[#141414] px-8 py-4 rounded-xl font-medium text-[16px] hover:bg-[#b5e62d] transition-colors whitespace-nowrap">
        Open Account
      </button>

    </div>    
    </div>
  )
}

export default Section7
