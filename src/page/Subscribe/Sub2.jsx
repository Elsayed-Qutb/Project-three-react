import React from "react";

export default function Sub2() {
  return (
    <section className="flex justify-center mt-10 lg:mt-15">
      <div className="container flex flex-col gap-9 w-11/12 items-center lg:items-start lg:w-8/12 rounded-2xl bg-[#2f3744] p-4 lg:p-8">
{/* 
        <h1 className="font-Fraunces font-bold text-black/40 text-[20px]">
          How it works
        </h1> */}

        <img  className="w-8/12 hidden lg:flex" src="./Line.png"></img>

        <div className="grid grid-cols-1 lg:grid-cols-3 text-center lg:text-start w-full  gap-12">

          <div data-aos="flip-left" className="flex flex-col gap-5">
            <h1 className="font-Fraunces text-[#FDD6BA] font-bold text-[50px]">
              01
            </h1>
            <h1 className="font-bold font-Fraunces text-white text-[25px]">
              Pick your coffee{" "}
            </h1>
            <p className="text-[17px] text-gray-200">
              Select from our evolving range of artisan coffees. Our beans are
              ethically sourced and we pay fair prices for them. There are new
              coffees in all profiles every month for you to try out.
            </p>
          </div>

          <div data-aos="flip-right" className="flex flex-col gap-5">
            <h1 className="font-Fraunces text-[#FDD6BA] font-bold text-[50px]">
              02
            </h1>
            <h1 className="font-bold font-Fraunces text-white text-[25px]">
              Choose the frequency{" "}
            </h1>
            <p className="text-[17px] text-gray-200">
              Customize your order frequency, quantity, even your roast style
              and grind type. Pause, skip or cancel your subscription with no
              commitment through our online portal.
            </p>
          </div>

          <div data-aos="flip-left" className="flex flex-col gap-5">
            <h1 className="font-Fraunces text-[#FDD6BA] font-bold text-[50px]">
              03
            </h1>
            <h1 className="font-bold font-Fraunces text-white text-[25px]">
              Receive and enjoy!{" "}
            </h1>
            <p className="text-[17px] text-gray-200">
              We ship your package within 48 hours, freshly roasted. Sit back
              and enjoy award-winning world-class coffees curated to provide a
              distinct tasting experience.
            </p>
          </div>


        </div>
            {/* <button className="rounded-2xl py-4 px-8 font-Fraunces text-white border bg-[#0E8784] font-bold hover:text-[#0E8784] hover:bg-white hover:border duration-300">Create your plan</button> */}
      </div>
    </section>
  );
}
