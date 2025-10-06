import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../ultis/motion";

import { FaArrowRightLong } from "react-icons/fa6";
const SectionFour = () => {
  return (
    <div className="flex max-w-7xl items-center mx-auto justify-center gap-4 p-2 max-lg:flex-col max-lg:items-center max-md:flex sm:p-6 md:p-6 ">
      {/* left */}
      <motion.div 
      variants={fadeIn("right", 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
      
      
      className="flex w-1/2   items-center max-xl:w-2/3 justify-center max-md:w-3/4">
        <img src="stats.png" />
      </motion.div>

      {/* right */}
      <motion.div
      variants={fadeIn("left", 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
      
      className="w-1/2  max-md:w-full max-xl:ml-8  ">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="text-xl font-bold text-yellow-500 uppercase">
            schedule
          </div>
          <div className="w-[550px]     text-2xl font-bold max-md:w-[350px] max-sm:w-[300px] max-md:text-lg">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nam,
            dolorum?.
          </div>
          <div className="w-[550px]     max-sm:w-[300px] text-gray-400 max-md:w-[350px] max-md:text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe
            ducimus quidem tempore nulla, eius animi, magnam nesciunt recusandae
            blanditiis numquam dolorem aut mollitia accusamus distinctio optio
            facere id deserunt quod?
          </div>
          <a href="#" className=" group  flex w-full text-blue-400 items-center gap-4 justify-center  max-md:w-[400px]">
            <div className="font-semibold scale-100 tarnsition-all duration-300 group-hover:scale-105">Explore scheduling features </div>
            <span className="transition-all duration-600  group-hover:translate-x-8 ">
              <FaArrowRightLong />
            </span>
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default SectionFour;
