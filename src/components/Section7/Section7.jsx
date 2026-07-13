import React, { useState } from 'react'
import imgg from "../../img/Icon.png";

const testimonials = [
  {
    id: 1,
    text: "I recently started my own business, and YourBank has been instrumental in helping me set up my business accounts and secure the financing I needed. Their expert guidance and tailored solutions have been invaluable.",
    name: "John D",
  },
  {
    id: 2,
    text: "I recently started my own business, and YourBank has been instrumental in helping me set up my business accounts and secure the financing I needed. Their expert guidance and tailored solutions have been invaluable.",
    name: "John D",
  },
  {
    id: 3,
    text: "I recently started my own business, and YourBank has been instrumental in helping me set up my business accounts and secure the financing I needed. Their expert guidance and tailored solutions have been invaluable.",
    name: "John D",
  },
];

function Section7() {
  const [active, setActive] = useState(0);

  const prev = () =>
    setActive((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () =>
    setActive((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <div className='bg-[#1A1A1A] pb-[80px]'>
      <div className='flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4 pt-[60px] md:pt-[100px] px-5 md:px-0'>
        <div className='flex flex-col gap-[20px] text-center md:text-left'>
          <p className='text-[28px] md:text-[40px] w-full md:w-[550px] text-[white] font-medium'>Our <span className='text-[#CAFF33] font-medium'>Testimonials</span></p>
          <p className='text-[16px] md:text-[20px] w-full md:w-[750px] text-[white] font-normal'>Discover a range of comprehensive and customizable banking products at YourBank, designed to suit your unique financial needs and aspirations</p>
        </div>
        <div className='flex gap-3 md:ml-4 shrink-0'>
          <button className='bg-[#CAFF33] text-[#1A1A1A] w-[150px] md:w-[200px] rounded-[20px] text-[15px] p-[10px] cursor-pointer'>For Individuals</button>
          <button className='bg-[#262626] text-[#ffffff] w-[150px] md:w-[200px] rounded-[20px] text-[15px] p-[10px] cursor-pointer'>For Businesses</button>
        </div>
      </div>

      <div className="md:hidden mt-[40px] px-5">
        <div className="p-6 flex flex-col items-center text-center">
          <div className="mb-6">
            <img src={imgg} alt="" className="w-10 h-10 object-contain" />
          </div>
          <p className="text-white text-[16px] font-normal mb-8">
            {testimonials[active].text}
          </p>
          <p className="text-[#CAFF33] text-[18px] font-medium">
            {testimonials[active].name}
          </p>
        </div>

        <div className="flex justify-center items-center gap-6 mt-4">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-[#333] text-white flex items-center justify-center cursor-pointer"
            aria-label="Previous testimonial"
          >
            ←
          </button>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-[#333] text-white flex items-center justify-center cursor-pointer"
            aria-label="Next testimonial"
          >
            →
          </button>
        </div>
      </div>

      <div className='hidden md:flex justify-center items-center gap-4 mt-[50px]'>
        {testimonials.map((item) => (
          <div key={item.id} className="bg-[#1A1A1A] p-10 max-w-[564px] flex flex-col items-center text-center">
            <div className="mb-6">
              <img src={imgg} alt="" className="w-10 h-10 object-contain" />
            </div>
            <p className="text-white text-[16px] font-normal w-[404px] mb-8">
              {item.text}
            </p>
            <p className="text-[#CAFF33] text-[18px] font-medium">
              {item.name}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-[#262626] p-8 md:p-12 rounded-2xl border border-[#262626] flex flex-col lg:flex-row items-center justify-between gap-8 max-w-7xl mx-5 md:mx-auto mt-[60px] md:mt-[100px] text-center lg:text-left">

        <div className="max-w-3xl">
          <h2 className="text-white text-[24px] md:text-[32px] font-medium mb-4">
            Start your financial journey with <span className="text-[#CAFF33]">YourBank today!</span>
          </h2>

          <p className="text-[#B3B3B3] text-[16px] font-normal leading-relaxed">
            Ready to take control of your finances? Join YourBank now, and let us help you achieve your financial goals with our tailored solutions and exceptional customer service
          </p>
        </div>

        <button className="bg-[#CAFF33] text-[#141414] px-8 py-4 rounded-xl font-medium text-[16px] hover:bg-[#b5e62d] transition-colors whitespace-nowrap w-full lg:w-auto cursor-pointer">
          Open Account
        </button>

      </div>
    </div>
  )
}

export default Section7