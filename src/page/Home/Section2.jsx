import React from "react";

export default function Section2() {
  return (
    <section className="flex justify-center ">
      <div className="container relative w-ful lg:w-9/12  p-3 flex flex-col justify-center items-center mt-8 ">
        <img data-aos="fade-down" className=" w-11/12  lg:w-9/12" src="./Header.png"></img>

        <div className=" container w-11/12 lg:w-9/12 grid grid-cols-1 lg:grid-cols-4 absolute top-13 lg:top-25  gap-5 ">

          <div data-aos="fade-up-right" className="flex lg:flex-col items-center justify-center text-center w-full gap-3">
            <img className="w-5/12 lg:w-full" src="./Coffee1.png"></img>
            <div className="flex flex-col   ">
              <h1 className="font-bold">Gran Espresso</h1>
              <h1 className="text-[15px]">
                Light and flavorful blend with cocoa and black pepper for an
                intense experience.
              </h1>
            </div>
          </div>

          <div data-aos="fade-up-left" className="flex lg:flex-col items-center justify-center text-center w-full gap-3  ">
            <img className="w-5/12 lg:w-full" src="./Coffee2.png"></img>
            <div className="flex flex-col   ">
              <h1 className="font-bold">Planalto</h1>
              <h1 className="text-[15px]">
                Brazilian dark roast with rich and velvety body, and hints of
                fruits and nuts.
              </h1>
            </div>
          </div>

          <div data-aos="fade-up-right" className="flex lg:flex-col items-center justify-center text-center w-full gap-3 ">
            <img className="w-5/12 lg:w-full" src="./Coffee3.png"></img>

            <div className="flex flex-col   ">
              <h1 className="font-bold">Piccollo</h1>
              <h1 className="text-[15px]">
                Mild and smooth blend featuring notes of toasted almond and
                dried cherry.
              </h1>
            </div>
          </div>

          <div data-aos="fade-up-left" className="flex lg:flex-col items-center justify-center text-center w-full gap-3 ">
            <img className="w-5/12 lg:w-full" src="./Coffee4.png"></img>

            <div className="flex flex-col  ">
              <h1 className="font-bold">Danche</h1>
              <h1 className="text-[15px]">
                Ethiopian hand-harvested blend densely packed with vibrant fruit
                notes.
              </h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
