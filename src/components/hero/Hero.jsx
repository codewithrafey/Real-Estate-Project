import React from "react";
import image from "../../assets/hero-image.png";
import CountUp from "react-countup";

function Hero() {
  return (
    <div className="py-12 md:py-16">
      {/* Main grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center relative z-20">
        
        {/* Left Section */}
        <div className="flex justify-center items-start h-full w-full">
          <div className="text-white flex flex-col gap-8 justify-center w-full px-6 sm:px-10 max-w-lg">
            
            {/* Heading */}
            <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <div className="relative w-fit">
                <div className="absolute h-[40px] w-[40px] sm:h-[50px] sm:w-[50px] lg:h-[60px] lg:w-[60px] rounded-full bg-gradient-to-r from-amber-500 to-amber-300 -top-3 -right-6 lg:-right-8 z-10"></div>
                <h1 className="z-20 relative">Discover</h1>
              </div>
              Most Suitable <br /> Property
            </div>

            {/* Subtitle */}
            <div className="text-xs sm:text-sm font-light text-gray-300 space-y-1">
              <p className="max-w-sm">Find a variety of properties that suit you very easily
              Forget all difficulties in finding a residence for you</p>
            </div>

            {/* Search bar */}
            <div className="bg-white w-full flex justify-between items-center rounded-full shadow-md py-1.5 sm:py-2 px-3 sm:px-4">
              <input
                type="text"
                placeholder="Enter location..."
                className="flex-1 px-3 sm:px-4 py-2 outline-none  w-full text-black text-sm sm:text-base"
              />
              <button className="bg-blue-500 text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-full cursor-pointer text-sm sm:text-base">
                Search
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
              <div>
                <div className="text-xl text-center sm:text-2xl lg:text-3xl font-semibold">
                  <CountUp start={8800} end={9000} duration={4} />
                  <span className="text-amber-400">+</span>
                </div>
                <p className="text-xs sm:text-sm font-light text-gray-300">
                  Premium Product
                </p>
              </div>
              <div>
                <div className="text-xl text-center sm:text-2xl lg:text-3xl font-semibold">
                  <CountUp start={1950} end={2000} duration={4} />
                  <span className="text-amber-400">+</span>
                </div>
                <p className="text-xs sm:text-sm font-light text-gray-300">
                  Happy Customers
                </p>
              </div>
              <div>
                <div className="text-xl text-center sm:text-2xl lg:text-3xl font-semibold">
                  <CountUp end={28} />
                  <span className="text-amber-400">+</span>
                </div>
                <p className="text-xs sm:text-sm font-light text-gray-300">
                  Awards Winning
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex justify-center items-center w-full">
          <div className="w-3/4  border-8 border-gray-500 rounded-t-full overflow-hidden shadow-lg">
            <img
              src={image}
              className="object-cover w-full h-full"
              alt="hero"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
