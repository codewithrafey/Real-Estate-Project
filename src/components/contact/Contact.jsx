import React from "react";
import image from "../../assets/contact.jpg";
import { MdCall } from "react-icons/md";
import { AiFillMessage } from "react-icons/ai";
import { BiSolidMessage } from "react-icons/bi";
import { FaVideo } from "react-icons/fa";

function Contact() {
  const data = [
    {
      icon: <MdCall className="text-2xl text-blue-600" />,
      text: "Call",
      number: "+92 312 0281155",
      button: "Call now",
    },
    {
      icon: <AiFillMessage className="text-2xl text-green-600" />,
      text: "Chat",
      number: "+92 312 0281155",
      button: "Chat now",
    },
    {
      icon: <FaVideo className="text-2xl text-purple-600" />,
      text: "Video Call",
      number: "+92 312 0281155",
      button: "Video Call now",
    },
    {
      icon: <BiSolidMessage className="text-2xl text-orange-600" />,
      text: "Message",
      number: "+92 312 0281155",
      button: "Message now",
    },
  ];

  return (
    <div id="contact" className="px-4 sm:px-12 md:px-24 xl:px-32 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 max-md:gap-8 items-start">
        {/* left side content */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl text-amber-500 font-semibold">
              Our Contact Us
            </h2>
            <h1 className="text-4xl text-blue-900 font-bold">
              Easy to contact us
            </h1>
            <p className="text-sm text-gray-500">
              We always ready to help by providing the best services for you. We
              believe a good place to live can make your life better.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.map((info, i) => (
              <div
                key={i}
                className="p-4 rounded shadow-md hover:-translate-y-1 transition"
              >
                <div className="flex gap-4 items-center">
                  <div className="bg-gray-100 p-3 rounded-full">
                    {info.icon}
                  </div>
                  <div>
                    <h2 className="font-semibold">{info.text}</h2>
                    <p className="text-sm text-gray-600">{info.number}</p>
                  </div>
                </div>
                <button className="mt-5 w-full bg-gray-100 text-blue-600 font-semibold cursor-pointer hover:text-white py-2 rounded text-sm hover:bg-blue-700 transition">
                  {info.button}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* right side image */}
        <div className="flex max-md:justify-center justify-end">
          <div className="w-3/4 border-8 border-gray-300 h-full overflow-hidden rounded-t-full">
            <img
              src={image}
              className="w-full h-[500px] object-cover"
              alt="contact"
            />
          </div>
        </div>
      </div>

      {/* contact banner */}
      <div id="get-started" className="pt-18">
        <div className="w-full py-6 rounded bg-blue-600 text-center mx-auto space-y-6">
          <h1 className="text-3xl font-bold text-white">
            Get started with Homyz
          </h1>
          <p className="text-sm text-gray-300 font-medium">
            Subscribe and find super attractive price quotes from us. <br />
            Find your residence soon
          </p>
          <button className="px-5 py-2 border border-white rounded hover:bg-white hover:text-black transition cursor-pointer text-white font-semibold">
            <a href="mailto:rafeyshaikh57@gmail.com">Get Started</a>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Contact;
