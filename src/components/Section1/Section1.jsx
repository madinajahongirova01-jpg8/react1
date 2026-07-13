import React from 'react'
import img1 from '../../img/Logo.png'

const Section1 = () => {
    return (
        <div className='bg-[#1C1C1C] p-4 md:p-6'>
            <div className='flex justify-between items-center max-w-[1596px] mx-auto w-full md:h-[95px] md:px-[20px] md:rounded-[50px] md:bg-[#262626]'>
                <div className='flex items-center bg-white md:bg-transparent px-4 py-2 md:p-0 rounded-full'>
                    <img src={img1} alt="" className="h-6 md:h-auto object-contain" />
                </div>

                <div className='hidden md:flex w-full'>
                    <div className='text-[white] flex gap-[30px] justify-center items-center w-full'>
                        <button className='bg-[#262626] text-[white] p-[12px] rounded-[50px] cursor-pointer'>Home</button>
                        <p>Careers</p>
                        <p>About</p>
                        <p>Security</p>
                    </div>
                    <div className='text-[white] flex gap-[30px] justify-center items-center w-full'>
                        <p>Sign Up</p>
                        <button className='bg-[#CAFF33] w-[109px] h-[55px] rounded-[50px] text-black font-bold cursor-pointer'>Login</button>
                    </div>
                </div>

                <button className='md:hidden bg-[#CAFF33] w-11 h-11 rounded-full flex flex-col justify-center items-center gap-1 cursor-pointer'>
                    <span className='w-5 h-[2px] bg-[#141414] rounded-full'></span>
                    <span className='w-5 h-[2px] bg-[#141414] rounded-full'></span>
                    <span className='w-5 h-[2px] bg-[#141414] rounded-full'></span>
                </button>
            </div>
        </div>
    )
}

export default Section1