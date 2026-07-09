import React from "react";

export default function Main2() {
  return (
    <section className="  flex justify-center items-center mt-5">
      <div className="container w-full lg:w-8/12 justify-center gap-3 lg:gap-0  p-5 grid grid-cols-1 lg:grid-cols-2">

        <img data-aos="zoom-in-up" className="w-full lg:w-10/12" src="./manpng.png"></img>
        
        <div data-aos="flip-right" className="flex flex-col gap-5 lg:pr-10  text-center lg:text-start items-center lg:items-start justify-center">
          <h1 className="font-bold font-Fraunces text-[26px]">Our commitment</h1>
          <p>
            We’re built on a simple mission and a commitment to doing good along
            the way. We want to make it easy for you to discover and brew the
            world’s best coffee at home. It all starts at the source. To locate
            the specific lots we want to purchase, we travel nearly 60 days a
            year trying to understand the challenges and opportunities in each
            of these places. We collaborate with exceptional coffee growers and
            empower a global community of farmers through with well above
            fair-trade benchmarks. We also offer training, support farm
            community initiatives, and invest in coffee plant science. Curating
            only the finest blends, we roast each lot to highlight tasting
            profiles distinctive to their native growing region.
          </p>
        </div>
      </div>
    </section>
  );
}
