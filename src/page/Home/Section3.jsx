import React from "react";
import { Gift } from "lucide-react";
import { TruckElectric } from "lucide-react";

export default function Section3() {
  return (
    <section className="mt-120 lg:mt-60 flex justify-center">
      <div  className="container relative w-10/12 bg-[#2f3744] rounded-2xl flex flex-col items-center justify-center p-5 pb-20 lg:pb-55 lg:p-14">
        <div data-aos="flip-right" className=" w-full lg:w-1/3 flex flex-col text-center gap-6">
          <h1 className="font-Fraunces font-bold text-white text-[30px]">
            Why choose us?
          </h1>
          
          <p className="text-white">
            A large part of our role is choosing which particular coffees will
            be featured in our range. This means working closely with the best
            coffee growers to give you a more impactful experience on every
            level.
          </p>
        </div>

        <div className="absolute -bottom-205 lg:-bottom-17 grid grid-cols-1 lg:grid-cols-3 w-9/12 gap-6 ">

          <div data-aos="zoom-in" className="bg-[#0E8784] flex flex-col items-center justify-center text-center gap-5 p-8 rounded-2xl">
            <img src="./BeanIcon.png" className="w-1/5" color="#FDD6BA" />
            <h1 className="font-Fraunces text-white font-bold text-[19px]">
              Best quality
            </h1>
            <h1 className="font-bold text-gray-200">
              Discover an endless variety of the world’s best artisan coffee
              from each of our roasters.
            </h1>
          </div>

          <div data-aos="zoom-in" className="bg-[#0E8784] flex flex-col items-center justify-center text-center gap-5 p-8 rounded-2xl">
            <Gift size={50} color="#FDD6BA" />
            <h1 className="font-Fraunces text-white font-bold text-[19px]">
             Exclusive benefits
            </h1>
            <h1 className="font-bold text-gray-200">
             Special offers and swag when you subscribe, including 30% off your first shipment.
            </h1>
          </div>

          <div data-aos="zoom-in" className="bg-[#0E8784] flex flex-col items-center justify-center text-center gap-5 p-8 rounded-2xl">
            <TruckElectric  size={50} color="#FDD6BA" />
            <h1 className="font-Fraunces text-white font-bold text-[19px]">
            Free shipping
            </h1>
            <h1 className="font-bold text-gray-200">
             We cover the cost and coffee is delivered fast. Peak freshness: guaranteed.
            </h1>
          </div>

        </div>

      </div>
    </section>
  );
}
