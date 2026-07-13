import React from 'react'

const faqs = [
  {
    id: 1,
    question: "How do I open an account with YourBank?",
    answer:
      'Opening an account with YourBank is easy. Simply visit our website and click on the "Open an Account" button. Follow the prompts, provide the required information, and complete the application process. If you have any questions or need assistance, our customer support team is available to help.',
  },
  {
    id: 2,
    question: "What documents do I need to provide to apply for a loan?",
    answer:
      "The documents required for a loan application may vary depending on the type of loan you are applying for. Generally, you will need to provide identification documents (such as a passport or driver's license), proof of income (such as pay stubs or tax returns), and information about the collateral (if applicable). Our loan officers will guide you through the specific requirements during the application process.",
  },
  {
    id: 3,
    question: "How can I access my accounts online?",
    answer:
      'Accessing your accounts online is simple and secure. Visit our website and click on the "Login" button. Enter your username and password to access your accounts. If you haven\'t registered for online banking, click on the "Enroll Now" button and follow the registration process. If you need assistance, our customer support team is available to help.',
  },
  {
    id: 4,
    question: "Are my transactions and personal information secure?",
    answer:
      "At YourBank, we prioritize the security of your transactions and personal information. We employ industry-leading encryption and multi-factor authentication to ensure that your data is protected. Additionally, we regularly update our security measures to stay ahead of emerging threats. You can bank with confidence knowing your information is safe with us.",
  },
];

function Section6() {
  return (
    <div className="bg-[#1A1A1A]">
      <div className="pt-[60px] md:pt-[80px] px-5 md:px-0 text-center md:text-left">
        <p className="text-[#CAFF33] text-[28px] md:text-[40px] md:ml-[45px] font-medium">
          Frequently <span className='text-[white] font-medium'>Asked Questions</span>
        </p>
        <p className="text-[#B3B3B3] text-[16px] md:text-[18px] font-normal max-w-[888px] mx-auto md:ml-[45px] md:mr-0">
          Still you have any questions? Contact our Team via support@yourbank.com
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-5 mt-10 px-5 md:px-10'>
        {faqs.map((item) => (
          <div
            key={item.id}
            className="bg-[#141414] p-6 md:p-10 rounded-2xl border border-[#262626] w-full md:max-w-4xl"
          >
            <h3 className="text-white text-[18px] md:text-[20px] font-medium mb-6">
              {item.question}
            </h3>

            <div className="border-t border-[#262626] my-6"></div>

            <p className="text-[#B3B3B3] text-[15px] md:text-[16px] font-normal leading-relaxed">
              {item.answer}
            </p>
          </div>
        ))}
      </div>

      <div className='flex justify-center items-center mt-10 pb-16 px-5'>
        <button className='bg-[#424141] px-[40px] py-[16px] rounded-[32px] text-[white] font-medium text-[16px] cursor-pointer'>
          Load All FAQ's ▼
        </button>
      </div>
    </div>
  )
}
export default Section6