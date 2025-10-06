import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "framer-motion";
import { fadeIn } from "../ultis/motion";
const SectionFive = () => {
  return (
    <div className="mx-auto flex max-w-7xl items-center justify-center gap-4 p-2 max-lg:flex-col max-lg:items-center max-md:flex sm:p-6 md:p-6">
      {/* right */}
      <motion.div
        variants={fadeIn("right", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="w-1/2 max-xl:ml-8 max-md:w-full"
      >
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="text-xl font-bold text-green-500 uppercase">
            manitor
          </div>
          <div className="w-[550px] text-2xl font-bold max-md:w-[350px] max-md:text-lg max-sm:w-[300px]">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nam,
            dolorum?.
          </div>
          <div className="w-[550px] text-gray-400 max-md:w-[350px] max-md:text-sm max-sm:w-[300px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe
            ducimus quidem tempore nulla, eius animi, magnam nesciunt recusandae
            blanditiis numquam dolorem aut mollitia accusamus distinctio optio
            facere id deserunt quod?
          </div>
          <a
            href="#about"
            className="group flex w-full items-center justify-center gap-4 text-blue-400 max-md:w-[400px]"
          >
            <div className="tarnsition-all scale-100 font-semibold duration-300 group-hover:scale-105">
              Learn more about monitoring{" "}
            </div>
            <span className="transition-all duration-600 group-hover:translate-x-8">
              <FaArrowRightLong />
            </span>
          </a>
        </div>
      </motion.div>
      {/* left */}
      <motion.div
        variants={fadeIn("left", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="flex w-1/2 items-center justify-center max-xl:w-2/3 max-md:w-3/4"
      >
        <img src="monitor-card.png" />
      </motion.div>
    </div>
  );
};

export default SectionFive;
