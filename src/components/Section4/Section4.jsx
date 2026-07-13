import React from "react";

import icon1 from "../../img/Icon Container (1).png";
import icon2 from "../../img/Icon Container (2).png";
import icon3 from "../../img/Icon Container.png";
import icon4 from "../../img/Icon Container (1).png";


const Surato = ({ image, title }) => {
  return (
    <div className="bg-[#141414] p-6 rounded-xl border border-[#262626] flex flex-col items-center text-center">
      <div className="p-3 bg-[#1A1A1A] rounded-full mb-4">
        <img
          src={image}
          alt=""
          className="w-6 h-6 object-contain"
        />
      </div>

      <p className="text-[16px] font-medium text-white">
        {title}
      </p>
    </div>
  );
};


const Section4 = () => {

  const cards = [
    {
      id:1,
      image:icon1,
      title:"Managing Personal Finances"
    },
    {
      id:2,
      image:icon2,
      title:"Saving for the Future"
    },
    {
      id:3,
      image:icon3,
      title:"Homeownership"
    },
    {
      id:4,
      image:icon4,
      title:"Education Funding"
    },
  ];


  const stats = [
    {
      id:1,
      number:"78%",
      text:"Secure Retirement Planning"
    },
    {
      id:2,
      number:"63%",
      text:"Manageable Debt Consolidation"
    },
    {
      id:3,
      number:"91%",
      text:"Reducing financial burdens"
    },
  ];


  const Odamcha1 = [
    {
      id:1,
      image:icon1,
      title:"Startups and Entrepreneurs"
    },
    {
      id:2,
      image:icon2,
      title:"Cash Flow Management"
    },
    {
      id:3,
      image:icon3,
      title:"Business Expansion"
    },
    {
      id:4,
      image:icon4,
      title:"Payment Solutions"
    },
  ];


  const Odamcha = [
    {
      id:1,
      number:"65%",
      text:"Cash Flow Management"
    },
    {
      id:2,
      number:"70%",
      text:"Drive Business Expansion"
    },
    {
      id:3,
      number:"45%",
      text:"Streamline payroll processing"
    },
  ];


  return (
    <section className="bg-[#1A1A1A] p-10 min-h-screen text-white flex flex-col gap-12">

      <div className="mt-[80px]">
        <p className="text-[#CAFF33] text-[40px] font-medium">
          Use Cases
        </p>

        <p className="text-[#B3B3B3] text-[18px] font-normal max-w-3xl">
          At YourBank, we cater to the diverse needs of individuals and businesses alike, offering a wide range of financial solutions.
        </p>
      </div>


    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">


        <div className="grid grid-cols-2 gap-4 bg-[#1A1A1A] p-6 rounded-2xl border border-[#262626]">

          {cards.map((item)=>(
            <Surato
              key={item.id}
              image={item.image}
              title={item.title}
            />
          ))}

        </div>



        <div className="flex flex-col justify-between">

          <div>
            <h3 className="text-[28px] font-semibold mb-4">
              For Individuals
            </h3>

            <p className="text-[#B3B3B3] text-[16px] leading-relaxed mb-8">
              For individuals, our mortgage services pave the way to homeownership, and our flexible personal loans provide vital support during various life milestones. We also prioritize retirement planning, ensuring a financially secure future for our customers.
            </p>
          </div>



          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-[#262626] pt-8">

            {stats.map((item)=>(
              <div key={item.id}>

                <p className="text-[#CAFF33] text-[36px] font-bold">
                  {item.number}
                </p>

                <p className="text-[#B3B3B3] text-[14px] mt-1">
                  {item.text}
                </p>

              </div>
            ))}

          </div>



          <button className="mt-8 bg-[#1A1A1A] border border-[#262626] text-white px-6 py-3 rounded-full text-[14px] w-[148px] ">
            Learn More
          </button>

        </div>

      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ">

        <div className="flex flex-col justify-between">

          <div>
            <h3 className="text-[28px] font-semibold mb-4">
              For Business
            </h3>

            <p className="text-[#B3B3B3] text-[16px] leading-relaxed mb-8">
              For businesses, we empower growth with working capital solutions that optimize cash flow, and our tailored financing options fuel business expansion. Whatever your financial aspirations, YourBank is committed to providing the right tools and support to achieve them.
            </p>
          </div>



          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-[#262626] pt-8">

            {Odamcha.map((item)=>(
              <div key={item.id}>

                <p className="text-[#CAFF33] text-[36px] font-bold">
                  {item.number}
                </p>

                <p className="text-[#B3B3B3] text-[14px] mt-1">
                  {item.text}
                </p>

              </div>
            ))}

          </div>



          <button className="mt-8 bg-[#1A1A1A] border border-[#262626] text-white px-6 py-3 rounded-full text-[14px] w-[148px] ">
            Learn More
          </button>

        </div>


        <div className="grid grid-cols-2 gap-4 bg-[#1A1A1A] p-6 rounded-2xl border border-[#262626] order-first lg:order-last">

          {Odamcha1.map((item)=>(
            <Surato
              key={item.id}
              image={item.image}
              title={item.title}
            />
          ))}

        </div>

      </div>

    </section>
    
  );
};


export default Section4;
