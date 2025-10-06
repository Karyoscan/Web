import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../ultis/motion";


const SectionLast = () => {
  return (
    <motion.div
     variants={fadeIn("up", 0.2)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
    
    
    className="my-20 flex flex-col items-center justify-center">
      {/* part1 */}
      <div className="my-2 flex flex-col items-center p-4">
        <div className="py-4 text-3xl font-bold">
          How can you help your business ?
        </div>
        <div className="font-medium text-gray-400">
          When you resell besnik you build trust and increase
        </div>
      </div>
      {/* part2 */}
      <div className="flex max-md:flex-col">
        {/* 1 */}
        <div className="flex w-full flex-col items-center gap-4 p-2 max-lg:p-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-300/80 text-2xl font-bold text-white text-shadow-black text-shadow-sm">
            1
          </div>
          <div className="text-center font-bold min-lg:text-xl">
            Lorem ipsum dolor sit amet.
          </div>
          <div className="text-center font-bold text-gray-400 max-md:text-[14px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis,
            quo.
          </div>
        </div>
        {/* 2 */}
        <div className="flex w-full flex-col items-center justify-center gap-4 p-2 max-lg:p-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-300/50 text-2xl font-bold text-white text-shadow-black text-shadow-sm">
            2
          </div>
          <div className="text-center font-bold min-lg:text-xl">
            Lorem ipsum dolor sit amet.
          </div>
          <div className="text-center font-bold text-gray-400 max-md:text-[14px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis,
            quo.
          </div>
        </div>
        {/* 3 */}
        <div className="flex w-full flex-col items-center justify-center gap-4 max-lg:p-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-300/50 text-2xl font-bold text-white text-shadow-black text-shadow-sm">
            3
          </div>
          <div className="text-center font-bold min-lg:text-xl">
            We get to work fast{" "}
          </div>
          <div className="text-center font-bold text-gray-400 max-md:text-[14px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis,
            quo.
          </div>
        </div>
      </div>
      <button className="mt-8 flex h-12 w-52 cursor-pointer items-center justify-center rounded-2xl bg-blue-500 px-4 py-2 font-bold text-white shadow-xl shadow-gray-500 transition-all text-shadow-black text-shadow-lg hover:bg-blue-500/50">
        Become a Partner
      </button>
    </motion.div>
  );
};

export default SectionLast;
