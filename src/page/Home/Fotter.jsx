import React from "react";

export default function Fotter() {
  return (
    <footer className="flex justify-center mt-4">
      <div className="container bg-[#2f3744] w-full  lg:w-9/12 p-5 lg:px-12 lg:p-7 gap-5 flex flex-col lg:flex-row text-center items-center justify-between ">
        <img className= " w-7/12 lg:w-1/5" src="./FooterLogo.png"></img>
        <nav className="text-gray-300 flex gap-3 lg:gap-6">
          <a className="hover:text-[#fed5b9] duration-300">Home</a>
          <a className="hover:text-[#fed5b9] duration-300">About Us</a>
          <a className="hover:text-[#fed5b9] duration-300">Create your plan</a>
        </nav>
        <img  src="./SocialIcons.png"></img>
      </div>
    </footer>
  );
}
