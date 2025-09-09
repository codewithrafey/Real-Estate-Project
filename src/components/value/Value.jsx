import React, { useState } from "react";
import image from "../../assets/value.png";
import data from "../../utils/accordion";
import { MdKeyboardArrowDown } from "react-icons/md";
import { MdKeyboardArrowUp } from "react-icons/md";

function Value() {
  const [openIndex, setOpenIndex] = useState(0); // pehla open by default

  return (
    <div id="value" className="px-4 sm:px-12 md:px-24 xl:px-32 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 max-md:gap-8 items-start">
        
        {/* Left side image */}
        <div className="flex max-md:justify-center">
          <div className="w-3/4 border-8 border-gray-300 h-full overflow-hidden rounded-t-full">
            <img
              src={image}
              className="w-full h-full object-cover"
              alt="value"
            />
          </div>
        </div>

        {/* Right side content */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl text-amber-500 font-semibold">Our Value</h2>
            <h1 className="text-4xl text-blue-900 font-bold">
              Value We Give to You
            </h1>
            <p className="text-sm text-gray-500">
              We always ready to help by providing the best services for you. We
              believe a good place to live can make your life better.
            </p>
          </div>

          {/* Custom Accordion */}
          <div className="space-y-3">
            {data.map((item, i) => (
              <div key={i} className="">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="flex justify-between items-center w-full cursor-pointer px-4 py-3 text-base font-medium text-left text-blue-900 bg-blue-100 rounded-lg hover:bg-blue-200"
                >
                  <div className="flex gap-4 items-center">
                    <div className="p-2 bg-blue-300 rounded">{item.icon}</div>
                  {item.heading}
                  </div>
                  <span>{openIndex === i ? (<MdKeyboardArrowUp/>) : (<MdKeyboardArrowDown/>)}</span>
                </button>

                {openIndex === i && (
                  <div className="px-4 pt-3 pb-2 text-gray-600">
                    {item.detail}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Value;
