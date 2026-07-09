import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { TextAlignJustify } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="  flex flex-col items-center justify-center">
      <div className="container w-11/12 lg:w-10/12 flex justify-between items-center p-5 border-b-2 rounded-2xl border-black">
        <img className="w-1/2 lg:w-2/12 " src="./Logo.png"></img>

        <nav className="font-barlow hidden lg:flex gap-6 text-[13px]">
          <Link
            to={"/"}
            className="text-[#83888F] hover:text-black transtion duration-300 font-medium"
          >
            HOME
          </Link>
          <Link
            to={"/About"}
            className="text-[#83888F] hover:text-black transtion duration-300 font-medium"
          >
            ABOUT US
          </Link>
          <Link
            to={"/Subscribe"}
            className="text-[#83888F] hover:text-black transtion duration-300 font-medium"
          >
            CREATE YOUR PLAN
          </Link>
        </nav>


        <button className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
          <TextAlignJustify className="flex md:hidden " />
        </button>
      </div>
        {isOpen && (
          <div class=" flex lg:hidden flex-col w-8/12 space-y-4 p-5 border-b  mt-1 rounded-2xl">
            <label class="relative flex items-center cursor-pointer">
              <input
               
                class="sr-only peer"
                name="futuristic-radio"
                type="radio"
              />
              <div class="w-1/5 h-6 bg-transparent border-2 border-red-500 rounded-full peer-checked:bg-red-500 peer-checked:border-red-500 peer-hover:shadow-lg peer-hover:shadow-red-500/50 peer-checked:shadow-lg peer-checked:shadow-red-500/50 transition duration-300 ease-in-out"></div>
              <span class="ml-2 text-black">
                <Link
                  to={"/"}
                  className=" font-medium"
                >
                  HOME
                </Link>
              </span>
            </label>
            <label class="relative flex items-center cursor-pointer">
              <input
                class="sr-only peer"
                name="futuristic-radio"
                type="radio"
              />
              <div class="w-1/5 h-6 bg-transparent border-2 border-yellow-500 rounded-full peer-checked:bg-yellow-500 peer-checked:border-yellow-500 peer-hover:shadow-lg peer-hover:shadow-yellow-500/50 peer-checked:shadow-lg peer-checked:shadow-yellow-500/50 transition duration-300 ease-in-out"></div>
              <span class="ml-2 text-black">
                {" "}
                <Link
                  to={"/About"}
                  className=" font-medium"
                >
                  ABOUT US
                </Link>
              </span>
            </label>
            <label class="relative flex items-center cursor-pointer">
              <input
                class="sr-only peer"
                name="futuristic-radio"
                type="radio"
              />
              <div class="w-1/5 h-6 bg-transparent border-2 border-green-500 rounded-full peer-checked:bg-green-500 peer-checked:border-green-500 peer-hover:shadow-lg peer-hover:shadow-green-500/50 peer-checked:shadow-lg peer-checked:shadow-green-500/50 transition duration-300 ease-in-out"></div>
              <span class="ml-2 text-black">
                <Link
                  to={"/Subscribe"}
                  className="  font-medium"
                >
                  CREATE YOUR PLAN
                </Link>
              </span>
            </label>
          </div>
        )}
    </header>
  );
}
