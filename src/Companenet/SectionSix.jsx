import React, { useState } from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../ultis/motion";

const SectionSix = () => {
  const [cont, setConst] = useState(1);

  return (
    <motion.div
    variants={fadeIn("down", 0.2)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
    
    
    className="">
      {/* 1 */}
      <div className="text-center text-4xl font-bold max-md:text-3xl max-sm:text-2xl">
        Pricing
      </div>
      <div className="my-20 flex justify-center gap-4">
        {/* 2 */}
        <div className="mr-4 flex w-1/3 flex-col gap-4 rounded-xl p-4 shadow-lg shadow-gray-400">
          <div className="text-xl text-gray-400 max-lg:text-[16px]">
            Starter
          </div>
          <div className="text-3xl font-bold max-lg:text-xl max-sm:text-sm">
            ${2400 * cont}/mo
          </div>
        </div>
        <div className="flex w-1/3 flex-col gap-4 rounded-xl p-4 shadow-lg shadow-gray-400">
          <div className="text-xl text-gray-400 max-md:text-[16px]">
            Business
          </div>
          <div className="text-3xl font-bold max-lg:text-xl max-sm:text-sm">
            ${4500 * cont}/mo
          </div>
        </div>
      </div>
      {/* 3 */}
      <div>
        <div className="text-center text-xl text-gray-400 max-md:text-[16px]">
          {cont} products
        </div>
        <div className="my-4 flex items-center justify-center gap-4 text-center">
          <div className="text-xl font-bold text-gray-400 max-md:text-[14px]">
            1
          </div>
          <input
            value={cont}
            type="range"
            min={1}
            max={50}
            onChange={(e) => setConst(parseInt(e.target.value))}
            className="w-[30%] bg-gray-300"
          />
          <div className="text-xl font-bold text-gray-400 max-md:text-[14px]">
            50
          </div>
        </div>
        <div className="my-10 flex flex-col items-center justify-center gap-4">
          <div className="text-2xl font-bold text-gray-500 max-md:text-xl">
            Ready to get started?{" "}
          </div>
          <button className="h-14 w-40 cursor-pointer rounded-2xl bg-blue-500 p-4 text-white hover:bg-blue-500/50">
            Get Started
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default SectionSix;
