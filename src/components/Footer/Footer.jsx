import React from 'react';

import logo from "../../img/logo.png"; 
import facebookIcon from "../../img/Button.png"; 
import twitterIcon from "../../img/Button (2).png"; 
import linkedinIcon from "../../img/Button (1).png"; 

const Footer = () => {
  return (
    <footer className="bg-[#141414] pt-16 pb-8 px-10 text-white border-t border-[#262626]">
      <div className="flex flex-col items-center max-w-7xl mx-auto">
        
        <div className="mb-8">
          <img src={logo} alt="YourBank Logo" className="h-10 object-contain" />
        </div>

        <div className="flex gap-6 text-[#B3B3B3] text-[16px] font-normal mb-12">
          <a href="#home">Home</a>
          <a href="#careers" >Careers</a>
          <a href="#about" >About</a>
          <a href="#security" >Security</a>
        </div>

        <div className="flex flex-col md:flex-row gap-6 text-[#ffffff] text-[16px] font-normal pb-12 border-b border-[#262626] w-full justify-center items-center">
          <div className="flex items-center gap-2">
            <span className="text-[#CAFF33]">✉</span>
            <span>hello@skillbirdge.com</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#CAFF33]">📞</span>
            <span>+91 91813 232309</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#CAFF33]">📍</span>
            <span>Somewhere in the World</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center w-full mt-8 gap-6 text-[#B3B3B3] text-[14px]">
          
          <div className="flex gap-3 order-last md:order-first">
            <a href="#facebook" className="">
              <img src={facebookIcon} alt="Facebook" className="w-8 h-8 " />
            </a>
            <a href="#twitter" className="">
              <img src={twitterIcon} alt="Twitter" className="w-8 h-8 " />
            </a>
            <a href="#linkedin" className="">
              <img src={linkedinIcon} alt="LinkedIn" className="w-8 h-8 " />
            </a>
          </div>

          <div>
            YourBank All Rights Reserved
          </div>

          <div className="flex gap-4">
              <a href="#privacy" >Privacy Policy</a>
              <span className="text-[#262626]">|</span>
            <a href="#terms" >Terms of Service</a>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
