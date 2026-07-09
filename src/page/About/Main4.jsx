import React from "react";

export default function Main4() {
  return (
    <section className="flex justify-center lg:pl-23  m-10">
      <div className="container w-10/12 lg:w-9/12 flex flex-col gap-10   ">
        <h1 className="font-Fraunces font-bold text-center lg:text-start text-gray-400 text-[25px]">
          Our headquarters
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">

          <div  data-aos="fade-right" className="flex flex-col gap-5 items-center lg:items-start border-b lg:border-none pb-3 rounded-2xl">
            <img className="w-1/8" src="./UK.png"></img>

            <h1 className="font-Fraunces font-bold text-black text-[25px]">
              United Kingdom
            </h1>

            <div className="text-black/90">
              <h1>68 Asfordby Rd</h1>
              <h1>Alcaston</h1>
              <h1>SY6 1YA</h1>
              <h1>+44 1241 918425</h1>
            </div>
          </div>

          <div  data-aos="fade-down" className="flex flex-col gap-5  items-center lg:items-start border-b lg:border-none pb-3 rounded-2xl">
            <img className="w-1/7" src="./Canada.png"></img>

            <h1 className="font-Fraunces font-bold text-black text-[25px]">
              Canada
            </h1>

            <div className="text-black/90">
              <h1>1528 Eglinton Avenue</h1>
              <h1>Toronto</h1>
              <h1>Ontario M4P 1A6</h1>
              <h1>+1 416 485 2997</h1>
            </div>
          </div>
          
          <div data-aos="fade-left" className="flex flex-col gap-5  items-center lg:items-start border-b lg:border-none pb-3 rounded-2xl">
            <img className="w-1/7" src="./Australia.png"></img>

            <h1 className="font-Fraunces font-bold text-black text-[25px]">
              Australia
            </h1>

            <div className="text-black/90">
              <h1> 36 Swanston Street</h1>
              <h1>Kewell</h1>
              <h1>Victoria</h1>
              <h1>+61 4 9928 3629</h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
