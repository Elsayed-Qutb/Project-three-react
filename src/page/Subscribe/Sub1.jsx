import React from "react";

export default function Sub1() {
  return (
    <section className="flex justify-center mt-7">
      <div data-aos="fade-right"
        className="container relative  w-11/12 h-130 lg:w-10/12  rounded-3xl flex lg:py-28 lg:px-20 bg-cover bg-right-top "
        style={{ backgroundImage: "url('/Hero3.png')" }}
      >
        <div data-aos="fade-down-right" className="flex flex-col w-full lg:w-6/12 gap-6 text-center lg:text-start justify-center items-center lg:items-start p-4 bg-black/40 lg:bg-black/0 rounded-2xl text-white">
          <h1 className="font-Fraunces font-bold text-[40px] lg:text-[72px] lg:leading-20">
            Create plan
          </h1>
          <p className="text-[19px] lg:text-[16px] w-9/12 text-gray-100">
            Coffee the way you wanted it to be. For coffee delivered tomorrow,
            or next week. For whatever brew method you use. For choice, for
            convenience, for quality.
          </p>
          
        </div>
      </div>
    </section>
  );
}
