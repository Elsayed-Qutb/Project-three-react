import React from "react";

export default function Section1() {
  return (
    <section className="flex justify-center mt-7">
      <div data-aos="fade-right"   
        className="container relative  w-11/12 h-130 lg:w-10/12  rounded-3xl flex lg:py-28 lg:px-20 bg-cover bg-right-top "
        style={{ backgroundImage: "url('/hero.png')" }}
      > 
      {/* <div className="absolute inset-0 md:bg-black/0 bg-black/30"></div> */}

        <div data-aos="fade-down-right" className="flex flex-col w-full lg:w-6/12 gap-6 text-center lg:text-start justify-center items-center lg:items-start p-4 bg-black/40 lg:bg-black/0 rounded-2xl text-white">
          <h1 className="font-Fraunces font-bold text-[40px] lg:text-[72px] lg:leading-20">Great coffee made simple.</h1>
          <p className="text-[19px] lg:text-[16px] text-gray-100">
            Start your mornings with the world’s best coffees. Try our expertly
            curated artisan coffees from our best roasters delivered directly to
            your door, at your schedule.
          </p>
          <button  className="rounded-2xl py-4 px-8 bg-[#0E8784] font-Fraunces font-bold hover:bg-white hover:text-[#0E8784] duration-300">Create your plan</button>
        </div>

      </div> 
    </section>
  );
}
