import React from "react";

import icon1 from "../../img/Icon Container.png";
import icon2 from "../../img/Icon Container (2).png";
import icon3 from "../../img/Icon Container (1).png";


const Card = ({ image, title, text }) => {
  return (
    <div className="text-center px-5 md:px-10 py-8 md:py-0 border-b md:border-b-0 md:border-r last:border-none border-[#333]">

      <div className="mx-auto w-16 h-16 rounded-full bg-[#202918] flex items-center justify-center mb-8">
        <img
          src={image}
          alt=""
          className="w-8 h-8 object-contain"
           />
      </div>


      <h2 className="text-white text-2xl font-semibold mb-5">
        {title}
      </h2>


      <p className="text-gray-400 leading-7">
        {text}
      </p>

    </div>
  );
};



const Section3 = () => {

  const data = [
    {
      id: 1,
      image: icon1,
      title: "Checking Accounts",
      text: "Enjoy easy and convenient access to your funds with our range of checking account options. Benefit from features such as online and mobile banking, debit cards, and free ATM access.",
    },

    {
      id: 2,
      image: icon2,
      title: "Savings Accounts",
      text: "Build your savings with our competitive interest rates and flexible savings account options. Whether you’re saving for a specific goal or want to grow your wealth over time, we have the right account for you.",
    },

    {
      id: 3,
      image: icon3,
      title: "Loans and Mortgages",
      text: "Realize your dreams with our flexible loan and mortgage options. From personal loans to home mortgages, our experienced loan officers are here to guide you through the application process and help you secure the funds you need.",
    },
  ];


  return (
    <section className="bg-[#191919] py-20 px-5">
      <div className="mt-[30px] mb-[50px] md:mt-[50px] md:mb-[50px]">
        <div className='flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4 max-w-7xl mx-auto'>
          <div className='flex flex-col gap-[20px] text-center md:text-left'>
            <p className='text-[32px] md:text-[40px] text-[#fff] w-full md:w-[550px]'>Our <span className='text-[#CAFF33]'>Products</span></p>
            <p className='text-[16px] md:text-[20px] w-full md:w-[750px] text-[white]'>Discover a range of comprehensive and customizable banking products at YourBank, designed to suit your unique financial needs and aspirations</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 md:ml-4 shrink-0">
            <button className='bg-[#CAFF33] text-[#1A1A1A] w-[200px] rounded-[20px] text-[15px] p-[10px] cursor-pointer'>For Individuals</button>
            <button className='bg-[#262626] text-[#ffffff] w-[200px] rounded-[20px] text-[15px] p-[10px] cursor-pointer'>For Businesses</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3">


        {data.map((item)=>(
          
          <Card
            key={item.id}
            image={item.image}
            title={item.title}
            text={item.text}
          />

        ))}


      </div>

    </section>

  );
};


export default Section3;