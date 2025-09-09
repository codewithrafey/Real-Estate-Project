import React, { useEffect, useState } from "react";
import logo from "../../assets/logo.png";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setOpen(!open);
  };

  useEffect(() => {
    const handleScroll = () => {
      if(window.scrollY > 35){
        setScrolled(true)
      }else{
        setScrolled(false)
      }
    }
  window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  

  return (
    <div className={`text-white z-50 sticky top-0 `}>
      <div className={`flex justify-between items-center py-3 px-4 sm:px-12 md:px-16 xl:px-32 ${scrolled ? "bg-gray-900 shadow-lg" : ""}`}>
        
        {/* Logo */}
        <img src={logo} width={100} alt="logo" />

        {/* Desktop Menu */}
        <div className="hidden md:flex justify-center items-center gap-6 text-sm">
          <a href="#residencies" className="hover:text-blue-400">Residencies</a>
          <a href="#value" className="hover:text-blue-400">Our Value</a>
          <a href="#contact" className="hover:text-blue-400">Contact Us</a>
          <a href="#get-started" className="hover:text-blue-400">Get Started</a>

          <button className="bg-blue-500 text-white rounded px-6 py-2 text-sm cursor-pointer hover:scale-105 transition-all duration-300">
            <a href="mailto:rafeyshaikh57@gmail.com">Contact</a>
          </button>
        </div>

        {/* Hamburger Button (mobile only) */}
        <button
          className="md:hidden text-2xl focus:outline-none"
          onClick={toggleMenu}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden flex flex-col items-center mx-auto bg-gray-900/80 text-white w-[80%] px-6 space-y-4 transition-all duration-500 ease-in-out ${
          open ? "max-h-screen opacity-100 py-4" : "h-0 opacity-0 overflow-hidden"
        }`}
      >
        <a href="#residencies" onClick={toggleMenu}>Residencies</a>
        <a href="#value" onClick={toggleMenu}>Our Value</a>
        <a href="#contact" onClick={toggleMenu}>Contact Us</a>
        <a href="#get-started" onClick={toggleMenu}>Get Started</a>

        <button className="bg-blue-500 text-white rounded px-6 py-2 text-sm cursor-pointer hover:scale-105 transition-all duration-300">
          <a href="mailto:rafeyshaikh57@gmail.com">Contact</a>
        </button>
      </div>
    </div>
  );
}

export default Navbar;
