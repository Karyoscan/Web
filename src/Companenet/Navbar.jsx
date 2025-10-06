import React, { useState } from "react";
import { IoMdClose, IoIosMenu } from "react-icons/io";
import { motion } from "framer-motion"
import { fadeIn } from "../ultis/motion";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  const Items = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About Us" },
    { href: "#service", label: "Our Service" },
    { href: "#testimonlats", label: "Testimonlats" },
  ];

  return (
    <motion.div
      variants={fadeIn("down",0.2)}
      initial="hidden"
      whileInView ="show"
      viewport={{once:true}}
      className="fixed top-0 right-0 left-0 z-50 border-b border-gray-100 bg-white/85 px-20 py-4 shadow-sm backdrop-blur-sm max-md:px-10"
    >
      <div className="container mx-auto flex h-16 w-full items-center justify-between px-4 max-md:justify-between sm:px-6 md:h-20 lg:px-8">
        {/* logo */}
        <div className="flex animate-bounce cursor-pointer items-center gap-1">
          <div className="z-40 h-4 w-4 scale-100 rounded-full bg-blue-500 opacity-75 hover:z-20 hover:scale-125 hover:opacity-100"></div>
          <div className="z-30 -ml-2 h-4 w-4 scale-100 rounded-full bg-red-500 opacity-75 transition-opacity hover:z-20 hover:scale-125 hover:opacity-100"></div>
        </div>
        {/* mobile menü button */}
        <div className="hidden cursor-pointer text-4xl text-black hover:text-black/50 max-md:block">
          <button onClick={() => setIsMenuOpen((state) => !state)}>
            {isMenuOpen ? <IoMdClose /> : <IoIosMenu />}
          </button>
        </div>

        {/* desktop navitems */}
        <div className="hidden gap-4 md:flex">
          {Items.map((item, index) => (
            <a
              onClick={() => setActiveLink(item.href)}
              className={`text-md relative font-medium duration-500 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-blue-600 after:transition-all hover:after:w-full ${
                activeLink === item.href
                  ? "text-blue-500 after:w-full"
                  : "text-gray-600 hover:text-gray-900"
              }`}
              key={index}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>
        {/* Get in Touch */}
        <div className="max-md:hidden">
          <button>
            <a
              href="newsletter"
              className="hidden rounded-2xl bg-blue-400 px-6 py-3 text-white shadow-lg transition-all duration-300 hover:bg-blue-400/60 md:block"
            >
              Get in Touch
            </a>
          </button>
        </div>
        {/* mobile menü */}
      </div>
      {/* mobil menü items */}
      {isMenuOpen && (
        <div className="hidden max-md:block">
          <div className="flex flex-col items-center gap-6 transition-all duration-500">
            {Items.map((items, index) => (
              <a
                onClick={() => {
                  setActiveLink(items.href);
                  setIsMenuOpen(false);
                }}
                className={`rounded-3xl px-8 py-2 font-medium transition-all duration-300 text-shadow-gray-300 text-shadow-lg hover:bg-gray-200/50 ${activeLink === items.href ? "text-blue-500" : "text-gray-600 hover:text-gray-900"}`}
                href={items.href}
                key={index}
              >
                {items.label}
              </a>
            ))}
            <button className="m-auto w-[70%] rounded-2xl bg-blue-400 px-6 py-3 text-white shadow-lg transition-all duration-300 hover:bg-blue-400/60">
              <a href="newsletter">Get in Touch</a>
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default Navbar;
