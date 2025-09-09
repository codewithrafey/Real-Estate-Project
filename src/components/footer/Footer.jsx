import React from "react";
import image from "../../assets/logo2.png";

function Footer() {
  return (
    <div className="sm:px-12 md:px-24 xl:px-32 py-10">
      <div className="flex max-md:flex-col max-md:items-center justify-between gap-6">
        <div className="flex flex-col gap-3 max-md:items-center">
          <img src={image} width={120} alt="" />
          <p className="text-sm text-gray-500">
            Our vision is to make all people <br />
            the best place to live for them.
          </p>
        </div>
        <div className="flex flex-col gap-2 max-md:items-center">
          <h1 className="text-4xl text-blue-900 font-bold">Information</h1>
          <p className="text-sm text-gray-500">Karachi, Pakistan</p>
          <div className="flex gap-3 pt-2">
            <p className="font-semibold">Property</p>
            <p className="font-semibold">Services</p>
            <p className="font-semibold">Product</p>
            <p className="font-semibold">About Us</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
