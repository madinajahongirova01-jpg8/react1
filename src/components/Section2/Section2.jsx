import React from "react";

const Odamon1 = [
    {
        id: 1,
        name: "Joel Kenley",
        price: "-$68.00",
    },
    {
        id: 2,
        name: "Mark Smith",
        price: "-$68.00",
    },
    {
        id: 3,
        name: "Lenen Roy",
        price: "-$68.00",
    },
];

const Odamon = [
    {
        id: 1,
        code: "INR",
        name: "Indian Rupees",
        value: "5,000",
    },
    {
        id: 2,
        code: "USD",
        name: "United States Dollar",
        value: "12.00",
    },
];


const Section2 = () => {
    return (
        <div className="bg-[#1A1A1A]">
            <div className="flex flex-col md:flex-row justify-center items-center max-w-[1596px] mx-auto w-full px-4 py-8 md:p-3 gap-10 md:gap-16 lg:gap-24">

                <div className="w-full md:w-auto text-center md:text-left">
                    <p className="text-white text-[28px] md:text-[40px] font-bold mt-[10px] md:mt-[20px] w-full md:w-[578px] leading-tight">
                        Welcome to YourBank
                        Empowering Your <span className="text-[#CAFF33]">Financial Journey</span>
                    </p>
                    <p className="text-white text-[14px] mt-[20px] w-full md:w-[640px] mx-auto md:mx-0">
                        At YourBank, our mission is to provide comprehensive banking solutions that empower individuals and businesses to achieve their financial goals. We are committed to delivering personalized and innovative services that prioritize our customers' needs.
                    </p>
                    <button className="bg-[#CAFF33] text-black mt-[20px] w-[218px] h-[73px] rounded-[50px] cursor-pointer font-bold">
                        Open Account
                    </button>
                </div>

                <section className="flex flex-col items-center gap-5 text-white w-full md:w-auto">

                    <div className="bg-[#202918] rounded-xl px-5 py-3 flex items-center gap-3 self-start md:self-center -mb-3 md:mb-0 z-10 relative">
                        <div className="w-8 h-8 bg-lime-400 rounded-full flex items-center justify-center text-black">
                            +
                        </div>

                        <div>
                            <h3 className="font-semibold">
                                +$5000.00
                            </h3>

                            <p className="text-xs text-gray-400">
                                Monthly Income
                            </p>
                        </div>
                    </div>

                    <div className="w-full max-w-[350px] bg-[#171717] border border-gray-800 rounded-2xl p-6">

                        <h2 className="mb-5 text-lg">
                            Your Transactions
                        </h2>
                        <div className="space-y-3">

                            {Odamon1.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center justify-between bg-[#222] rounded-xl p-3"
                                >

                                    <div className="flex items-center gap-3">

                                        <div className="w-8 h-8 rounded-full bg-lime-400 text-black flex items-center justify-center">
                                            ↔
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-400">
                                                Transaction
                                            </p>

                                            <h4>
                                                {item.name}
                                            </h4>
                                        </div>

                                    </div>


                                    <span className="font-bold">
                                        {item.price}
                                    </span>

                                </div>
                            ))}

                        </div>
                        <h2 className="mt-8 mb-4">
                            Money Exchange
                        </h2>
                        <div className="grid grid-cols-2">

                            {Odamon.map((item) => (
                                <div
                                    key={item.id}
                                    className="border border-gray-800 p-4"
                                >

                                    <div className="flex gap-2">


                                        <b>
                                            {item.code}
                                        </b>
                                    </div>
                                    <p className="text-xs text-gray-400 mt-2">
                                        {item.name}
                                    </p>
                                    <h3 className="mt-5 font-bold">
                                        {item.value}
                                    </h3>
                                </div>
                            ))}

                        </div>
                        <button className="w-full mt-5 py-3 rounded-full bg-[#252d1b] text-lime-400">
                            Exchange
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
};


export default Section2;