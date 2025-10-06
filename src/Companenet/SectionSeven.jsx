import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../ultis/motion";


const SectionSeven = () => {
  return (
    <div id="service" className="my-[250px] flex gap-30 max-xl:flex-col max-xl:items-center max-md:items-center max-md:justify-center">
      {/* left */}
      <motion.div 
      variants={fadeIn("right", 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
      
      className="item-center flex flex-col gap-4 md:w-1/2">
        <div className="max-md:text-lg w-[550px] text-4xl font-bold max-md:w-[350px] max-sm:w-[300px]">
          Fature of support with new shape{" "}
        </div>
        <div className="w-[500px] text-lg text-gray-400 max-md:w-[350px] max-md:text-sm max-sm:w-[300px]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe ducimus
          quidem tempore nulla, eius animi, magnam nesciunt recusandae
          blanditiis numquam dolorem aut mollitia accusamus distinctio optio
          facere id deserunt quod?
        </div>
        <ul className="ml-8 flex list-disc flex-col gap-2 marker:bg-red-400 max-md:text-[13px]">
          <li className="text-gray-400 marker:text-blue-500">
            UX desing cntent strategy
          </li>
          <li className="text-gray-400 marker:text-blue-500">
            Development bring
          </li>
        </ul>
        <button className="rounded-2xl bg-blue-700 px-4 py-2 text-white shadow-sm shadow-black md:w-[35%] max-xl:w-[40%]  max-md:w-[50%] max-sm:w-[60%] ">
          Get Start
        </button>
      </motion.div>

      {/* right */}

      <motion.div
       variants={fadeIn("left", 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
      
      
      className=" grid items-center grid-cols-2 max-xl:grid-cols-2 max-md:gap-4 max-xl:gap-20  max-lg:grid max-lg:grid-cols-2 max-md:grid-cols-1 xl:w-1/2 xl:-translate-x-20 xl:gap-x-10 xl:gap-y-8">
        <div className="relative  flex w-[350px] flex-col gap-4 rounded-2xl px-6 py-10 transition-all duration-300 hover:shadow-2xl">
          <img
            className="absolute left-8 h-10 w-10 -translate-y-12"
            src="pokemon-hareketli-resim-0074.gif"
            alt=""
          />
          <div className="text-xl font-bold"> Web Desing</div>
          <div className="w-[300px] text-sm text-gray-400 max-md:w-[300px]">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Voluptatum, labore! Consequuntur, ducimus!
          </div>
          <a href="#" className="text-blue-400 uppercase">
            learn more
          </a>
        </div>
        <div className="relative flex w-[350px] flex-col gap-4 rounded-2xl px-6 py-10 lg:mx-10 transition-all duration-300 hover:shadow-2xl">
          <img
            className="absolute left-8 h-10 w-10 -translate-y-12"
            src="pokemon-hareketli-resim-0007.gif"
            alt=""
          />
          <div className="text-xl font-bold"> Ad-Creatives</div>
          <div className="w-[300px] text-sm text-gray-400 max-xl:w-[250px] max-md:w-[300px]">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Voluptatum, labore! Consequuntur, ducimus!
          </div>
          <a href="#" className="text-blue-400 uppercase">
            learn more
          </a>
        </div>
         <div className="relative flex w-[350px] flex-col gap-4 rounded-2xl px-6 py-10  transition-all duration-300 hover:shadow-2xl">
          <img
            className="absolute left-8 h-10 w-10 -translate-y-12"
            src="pokemon-hareketli-resim-0021.gif"
            alt=""
          />
          <div className="text-xl font-bold">Automatipn</div>
          <div className="w-[300px] text-sm text-gray-400 max-xl:w-[250px] max-md:w-[300px]">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Voluptatum, labore! Consequuntur, ducimus!
          </div>
          <a href="#" className="text-blue-400 uppercase">
            learn more
          </a>
        </div>
        <div className="relative flex w-[350px] flex-col gap-4 rounded-2xl px-6 py-10 lg:mx-10 transition-all duration-300 hover:shadow-2xl">
          <img
            className="absolute left-8 h-10 w-10 -translate-y-12"
            src="pokemon-hareketli-resim-0100.gif"
            alt=""
          />
          <div className="text-xl font-bold">Infographics</div>
          <div className="w-[300px] text-sm text-gray-400 max-xl:w-[250px] max-md:w-[300px]">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Voluptatum, labore! Consequuntur, ducimus!
          </div>
          <a href="#" className="text-blue-400 uppercase">
            learn more
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default SectionSeven;
