import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "framer-motion";
import { fadeIn } from "../ultis/motion";

const SectionNine = () => {
  return (
    <motion.div
      variants={fadeIn("up", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="relative mb-20 flex h-60 flex-col items-baseline justify-center gap-2 rounded-2xl bg-blue-500 px-6 py-10 max-md:h-44"
    >
      <div className="text-3xl font-bold text-white max-md:text-xl">
        {" "}
        Subscribe newsletter
      </div>
      <div className="px-2 text-white max-md:w-[55%] max-md:text-sm max-sm:w-[56%] md:w-1/2 md:text-xl">
        {" "}
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Id dignissimos
        officia, assumenda beatae explicabo saepe.
      </div>

      <div className="abc absolute top-0 right-0 flex h-full w-1/2 items-center justify-end rounded-tr-2xl rounded-br-2xl bg-blue-600">
        <input
          className="h-16 w-60 rounded-l-2xl bg-white px-4 py-2 outline-none max-xl:h-14 max-lg:h-12 max-lg:w-36 max-md:h-10 max-md:w-32 max-md:text-[12px] max-md:placeholder:text-[10px] max-sm:h-8 max-sm:max-w-24 max-sm:px-2 max-sm:placeholder:text-[8px]"
          type="text"
          placeholder="Enter your email address"
        />
        <button
          className="group flex h-16 cursor-pointer items-center justify-center gap-1 rounded-r-2xl bg-green-400 text-white transition-all duration-300 hover:bg-green-300 max-xl:h-14 max-lg:h-12 max-lg:w-16 max-md:mr-1 max-md:h-10 max-md:w-14 max-md:text-[10px] max-sm:mr-0 max-sm:h-8 max-sm:w-10 max-sm:text-[8px] md:mr-5 md:w-24 lg:mr-6"
          type="button"
        >
          Discover
          <span className="transition-all duration-300 group-hover:-rotate-45">
            <FaArrowRightLong />
          </span>{" "}
        </button>
      </div>
    </motion.div>
  );
};

export default SectionNine;
