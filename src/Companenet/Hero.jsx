import React from "react";
import { IoMdStar } from "react-icons/io";
import { FaArrowRightLong } from "react-icons/fa6";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../ultis/motion";

const Hero = () => {
  const dizi = ["Balbasaur ", "Charmander", "Squirtle", "Caterpie", "Pikachu"];

  return (
    <section
      id="home"
      className="container mx-auto mt-44 flex flex-col items-center justify-between px-4 sm:px-6 md:flex-row lg:px-8"
    >
      {/* section Left */}
      <div className="w-full space-y-8 md:w-1/2">
        {/* badge */}
        <motion.div
          variants={fadeIn("right", 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="group mx-auto flex w-[80%] items-center gap-2 rounded-4xl bg-gray-50 px-2 py-1"
        >
          <span className="w-fit scale-100 rounded-full bg-blue-500/50 text-2xl text-blue-500 group-hover:scale-125 group-hover:text-amber-300">
            <IoMdStar />
          </span>

          <span className="font-medium md:text-sm">
            {" "}
            Jump Start your growth
          </span>
        </motion.div>

        <motion.h1
          variants={fadeIn("up", 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-4xl leading-tight font-bold md:text-5xl lg:text-6xl"
        >
          We boost the growth for{" "}
          <ReactTyped
            className="text-gray-300/40"
            strings={dizi}
            typeSpeed={80}
            backSpeed={100}
            loop
          ></ReactTyped>
          <span className="relative inline-block text-blue-500">
            Startup to Fortune 500
            <span className="absolute bottom-0 left-0 h-0.5 w-full bg-blue-100"></span>
          </span>
          <span className="item-center">
            Companies
            <span className="ml-2 inline-block animate-pulse">🕰</span>
          </span>
        </motion.h1>
        <motion.p
          variants={fadeIn("down", 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="lg-text-xl text-gray-500 md:text-lg"
        >
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga
          pariatur rem similique quod necessitatibus dolore dolores sequi quae,
          sunt, eum ea minus possimus, asperiores consectetur!
        </motion.p>
        <motion.div 
        variants={fadeIn("right", 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        
        
        className="flex gap-4">
          <input
            className="w-[50%] rounded-2xl border border-gray-300 p-3 outline-none focus:ring-1 focus:ring-blue-300 sm:w-[30%] md:w-[40%] md:p-4 lg:w-[30%]"
            placeholder="Email Address"
            type="email"
          />
          <button className="group flex w-[15%] cursor-pointer items-center justify-center rounded-2xl bg-blue-400 text-white hover:bg-blue-400/50 hover:shadow-lg hover:shadow-blue-400 sm:w-[15%] md:w-[15%]">
            <span className="scale-100 transition-all duration-500 group-hover:scale-125 group-hover:rotate-[-45deg]">
              <FaArrowRightLong />
            </span>
          </button>
        </motion.div>
      </div>

      {/* section rigth */}

      <motion.div 
      
      variants={fadeIn("left", 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
      
      className="mt-12 ml-0 w-full md:mt-0 md:ml-12 md:w-[49%]">
        <div className="w-[95%] scale-100 transition-transform duration-300 hover:scale-[1.02]">
          <img
            className="grayscale-100 transition-all duration-500 hover:grayscale-0"
            src="hero-image.jpg"
            alt="menü"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
