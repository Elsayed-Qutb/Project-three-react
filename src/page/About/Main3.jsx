import React from "react";

export default function Main3() {
  return (
    <section className=" flex justify-center mt-30 lg:mt-20">
      <div data-aos="fade-down" className="container relative w-10/12 bg-[#303845]  text-center lg:text-start p-5 pt-15 lg:pl-17 lg:py-20 rounded-2xl ">

      <div data-aos="zoom-in-right" className="w-full lg:w-1/2 flex flex-col gap-4 ">

        <h1 className="font-Fraunces font-bold text-[20px] lg:text-[28px] text-white"> Uncompromising quali</h1>
        <h1 className="text-gray-200 lg:w-10/12">
          Although we work with growers who pay close attention to all stages of
          harvest and processing, we employ, on our end, a rigorous quality
          control program to avoid over-roasting or baking the coffee dry. Every
          bag of coffee is tagged with a roast date and batch number. Our goal
          is to roast consistent, user-friendly coffee, so that brewing is easy
          and enjoyable.
        </h1>

      </div>

      <img data-aos="fade-down-left" className="absolute w-6/12 lg:w-3/10 -top-30 right-20 lg:-top-20 lg:right-40" src="./Bitmap.jpg"></img>

      </div>

    </section>
  );
}
