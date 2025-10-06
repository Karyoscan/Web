import React, { useState } from "react";
import { FaStar, FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeIn } from "../ultis/motion";

const SectionEight = () => {
  const Datas = [
    {
      id: 1,
      img: "pokemon-hareketli-resim-0074.gif",
      hName: "Web Desing",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
    },
    {
      id: 2,
      img: "pokemon-hareketli-resim-0007.gif",
      hName: "Web Desing",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
    },
    {
      id: 3,
      img: "pokemon-hareketli-resim-0008.gif",
      hName: "Web Desing",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
    },
    {
      id: 4,
      img: "pokemon-hareketli-resim-0021.gif",
      hName: "Web Desing",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
    },
    {
      id: 5,
      img: "pokemon-hareketli-resim-0040.gif",
      hName: "Web Desing",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
    },
    {
      id: 6,
      img: "pokemon-hareketli-resim-0073.gif",
      hName: "Web Desing",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
    },
    {
      id: 7,
      img: "pokemon-hareketli-resim-0100.gif",
      hName: "Web Desing",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
    },
  ];

  const [count, setCount] = useState(1);

  const Dongu = Datas.map((items) => {
    if (count == items.id || count + 1 == items.id || count + 2 == items.id) {
      return (
        <div
          id="testimonlats"
          key={items.id}
          className="flex flex-col items-center justify-center gap-4 rounded-2xl px-6 py-10 text-center transition-all duration-300 hover:shadow-2xl max-xl:w-[300px] xl:w-[350px]"
        >
          <img className="h-10 w-10" src={items.img} />
          <div className="flex text-blue-600">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />{" "}
          </div>

          <div className="text-xl font-bold"> {items.hName}</div>
          <div className="text-sm text-gray-400 max-xl:w-[250px] max-lg:w-[250px]">
            {items.text}
          </div>
        </div>
      );
    }
  });

  return (
    <motion.div
      variants={fadeIn("up", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="my-[100px] flex flex-col items-center justify-center px-8"
    >
      {/* top */}
      <div>
        <div className="text-3xl font-bold">
          Lorem ipsum dolor sit consectetur.
        </div>
        <div className="my-4 text-gray-400">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae,
          et.
        </div>
      </div>
      {/* bottom */}
      <div
        className={`max-lg:grid-col-1 my-20 grid gap-4 transition-all duration-300 ease-out lg:grid-cols-3 lg:text-sm`}
      >
        {Dongu}
      </div>
      <div className="flex cursor-pointer gap-4 text-3xl text-blue-400">
        <div
          onClick={() => {
            count >= 2 && setCount((state) => state - 1);
          }}
          className="flex h-10 w-10 scale-100 items-center justify-center rounded-full bg-gray-300/50 transition-all duration-300 hover:scale-125 hover:text-blue-400/50"
        >
          <FaAngleLeft />
        </div>
        <div
          onClick={() => {
            count !== Datas.length - 2 && setCount((state) => state + 1);
          }}
          className="flex h-10 w-10 scale-100 items-center justify-center rounded-full bg-gray-300/50 transition-all duration-300 hover:scale-125 hover:text-blue-400/50"
        >
          <FaAngleRight />
        </div>
      </div>
    </motion.div>
  );
};

export default SectionEight;
