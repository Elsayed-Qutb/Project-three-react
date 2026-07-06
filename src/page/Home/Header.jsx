import React from "react";
import { TextAlignJustify } from "lucide-react";

export default function Header() {
  return (
    <header className="  flex justify-center">

      <div className="container w-11/12 lg:w-10/12 flex justify-between items-center p-5 border-b-2 rounded-2xl border-black">

        <img className="w-1/2 lg:w-2/12" src="./Logo.png"></img>

        <nav className="font-barlow hidden lg:flex gap-6 text-[13px]">
          <a className="text-[#83888F] hover:text-black transtion duration-300 font-medium">
            HOME
          </a>
          <a className="text-[#83888F] hover:text-black transtion duration-300 font-medium">
            ABOUT US
          </a>
          <a className="text-[#83888F] hover:text-black transtion duration-300 font-medium">
            CREATE YOUR PLAN
          </a>
        </nav>

        <TextAlignJustify className="flex md:hidden " />
        
      </div>
    </header>
  );
}
