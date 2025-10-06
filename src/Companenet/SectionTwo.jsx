import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../ultis/motion";

const SectionTwo = () => {
  return (
    <motion.div
     variants={fadeIn("up", 0.2)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
    id="about" className="mb-20 flex w-full items-center justify-center gap-20 bg-gray-100/50 max-md:mt-20 max-md:flex-col max-md:items-center max-md:gap-12">
      <div className="max-lg:px-1 max-xl:">
        <div className="pt-4 pb-1  text-purple-600 uppercase">Active More</div>
        <div className="w-[250px] text-3xl font-bold     max-lg:text-xl max-md:text-xl">
          Purpose of a convay is to keep your team{" "}
        </div>
      </div>
      <div className="relative flex gap-4 max-md:translate-x-15 max-md:flex-col">
        <div className="pt-4 max-md:pb-4 max-lg:pb-4 ">
          <div className="relative font-bold after:absolute after:bottom-0 after:left-0 after:h-4 after:w-4 after:-translate-x-7 after:rounded-full after:bg-purple-500 after:shadow-2xl after:shadow-red-400">
            Built for impact
          </div>
          <p className="w-[350px] text-gray-400 max-lg:w-[200px] max-lg:text-sm max-md:w-[300px] max-xl:w-[300px] ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex
            voluptate autem libero, dolorem sunt quis provident?
          </p>
        </div>
        <div className="pt-4 max-md:pb-4 max-lg:pb-4  max-lg:px-1 ">
          <div className="relative font-bold after:absolute after:bottom-0 after:left-0 after:h-4 after:w-4 after:-translate-x-7 after:rounded-full after:bg-red-500 ">
            In sync with you
          </div>
          <p className="w-[350px] text-gray-400 max-lg:w-[200px] max-lg:text-sm max-md:w-[300px] max-xl:w-[300px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex
            voluptate autem libero, dolorem sunt quis provident?
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default SectionTwo;
