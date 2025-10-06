import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../ultis/motion";


import Logo from "../data/Logo";

const CompanyLogo = () => {
  return (
    <motion.div 
    variants={fadeIn("right", 0.2)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
    className="container mx-auto flex w-full overflow-hidden py-20">
      <div className="relative z-10 block w-[400px] shrink-1 rounded-sm bg-white px-4 py-2 text-sm font-bold before:absolute before:top-0 before:left-0 before:h-14 before:rounded-3xl before:border-l-4 before:border-blue-600 max-md:w-[400px] max-md:px-6 max-sm:w-[180px] max-sm:px-4">
        proud partner at
        <br /> Hubspot & Segment{" "}
      </div>
      <div className="animate-marquee flex h-12 justify-center max-sm:absolute">
        {Logo.map((item, index) => (
          <img
            className="z-0 h-8 w-36 pl-12 opacity-50 grayscale-100 transition-all duration-300 hover:opacity-100 hover:grayscale-0 max-lg:h-10 max-lg:w-24 max-lg:pl-4"
            src={item.src}
            key={index}
          />
        ))}

        {/* dupe */}
        {Logo.map((item, index) => (
          <img
            className="z-0 h-8 w-36 pl-12 opacity-50 grayscale-100 transition-all duration-300 hover:opacity-100 hover:grayscale-0 max-lg:h-10 max-lg:w-16 max-lg:pl-4"
            src={item.src}
            key={index}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default CompanyLogo;
