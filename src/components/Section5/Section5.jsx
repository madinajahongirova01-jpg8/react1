import React from 'react'

const categories = [
  { id: 1, label: "Online Banking" },
  { id: 2, label: "Financial Tools" },
  { id: 3, label: "Customer Support" },
];

const features = [
  {
    id: 1,
    title: "24/7 Account Access",
    text: "Enjoy the convenience of accessing your accounts anytime, anywhere through our secure online banking platform. Check balances, transfer funds, and pay bills with ease.",
  },
  {
    id: 2,
    title: "Mobile Banking App",
    text: "Enjoy the convenience of accessing your accounts anytime, anywhere through our secure online banking platform. Check balances, transfer funds, and pay bills with ease.",
  },
  {
    id: 3,
    title: "Secure Transactions",
    text: "Enjoy the convenience of accessing your accounts anytime, anywhere through our secure online banking platform. Check balances, transfer funds, and pay bills with ease.",
  },
  {
    id: 4,
    title: "Bill Pay and Transfers",
    text: "Enjoy the convenience of accessing your accounts anytime, anywhere through our secure online banking platform. Check balances, transfer funds, and pay bills with ease.",
  },
];

function Section5() {
  return (
    <div className="bg-[#1A1A1A]">
      <div className="pt-[60px] md:pt-[80px] px-5 md:px-0 text-center md:text-left">
        <p className="text-[#CAFF33] text-[32px] md:text-[40px] md:ml-[45px] font-medium">
          Our Features
        </p>
        <p className="text-[#B3B3B3] text-[16px] md:text-[18px] font-normal max-w-[888px] mx-auto md:ml-[45px] md:mr-0">
          Experience a host of powerful features at YourBank, including seamless online banking, secure transactions, and personalized financial insights, all designed to enhance your banking experience
        </p>
      </div>

      <div className='mt-[30px] md:mt-[50px] md:flex'>

        <div className="flex md:hidden items-center gap-6 bg-[#141414] rounded-full px-6 py-4 mx-5 mb-8 overflow-x-auto whitespace-nowrap">
          {categories.map((item, idx) => (
            <button
              key={item.id}
              className={`shrink-0 text-[15px] font-normal cursor-pointer ${
                idx === 0 ? 'text-[#CAFF33]' : 'text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <span className="text-gray-500 text-lg shrink-0">›</span>
        </div>

        <div className='hidden md:flex flex-col gap-4 mb-[40px] mr-[10px] ml-[10px] w-[308px] h-[255px] bg-[#141414] rounded-[20px] items-center pt-[10px]'>
          {categories.map((item, idx) => (
            <button
              key={item.id}
              className={`bg-[#262626] px-[40px] py-[16px] rounded-[32px] font-normal text-[16px] w-[212px] h-[64px] text-left flex items-center justify-between cursor-pointer ${
                idx === 0 ? 'text-[#CAFF33]' : 'text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className='flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-[40px] px-5 md:px-0 md:ml-[40px] md:mr-[10px] pb-10 md:pb-0'>
          {features.map((item) => (
            <div
              key={item.id}
              className="bg-[#141414] p-6 md:p-8 rounded-2xl border border-[#262626] w-full md:max-w-xl"
            >
              <div className="flex justify-between items-center mb-4 md:mb-6">
                <h3 className="text-white text-[20px] md:text-[24px] font-medium">
                  {item.title}
                </h3>
                <span className="text-[#CAFF33] text-[20px] md:text-[24px] shrink-0 ml-3">
                  ➔
                </span>
              </div>

              <p className="text-[#B3B3B3] text-[15px] md:text-[16px] font-normal leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export default Section5