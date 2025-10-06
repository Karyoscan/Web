import React from "react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { motion } from "framer-motion";
import { fadeIn } from "../ultis/motion";

const Footler = () => {
  const dizi = [<FaFacebookF />, <FaTwitter />, <FaLinkedinIn />];
  const dizi2 = [
    {
      title: "Company",
      sTitle: [
        "About",
        "Terms of Use",
        "Privacy Policy",
        "How it Works",
        "Contact Us",
      ],
    },
    {
      title: "GetHelp",
      sTitle: ["Support Carrer", "24h Service", "Quick Chat"],
    },
    {
      title: "Support",
      sTitle: ["FAQ", "Policy", "Business"],
    },
    {
      title: "Contact",
      sTitle: ["WhatsApp", "Support 24"],
    },
  ];

  const Items = dizi2.map((item, index) => {
    return (
      <div className="mb-12 flex flex-col gap-1" key={index}>
        <div className="mb-1 text-2xl font-bold">{item.title}</div>
        {item.sTitle.map((r, index) => {
          return (
            <div className="text-sm text-gray-400" key={index}>
              {" "}
              {r}
            </div>
          );
        })}
      </div>
    );
  });

  return (
    <motion.div
      variants={fadeIn("down", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="container mx-auto rounded-2xl bg-slate-50 px-4 py-16 sm:px-6 lg:px-8"
    >
      {/* top */}
      <div className="flex items-center border-b border-gray-300 py-8 max-lg:flex-col lg:flex lg:items-baseline">
        <div className="w-2/5 max-lg:w-4/5 max-lg:text-center">
          <div className="mb-4 flex items-center justify-center gap-2 text-2xl font-bold text-black lg:justify-normal">
            {" "}
            <div className="flex">
              <div className="z-20 h-4 w-4 rounded-2xl bg-blue-500 opacity-75"></div>
              <div className="z-10 h-4 w-4 -translate-x-1 rounded-2xl bg-red-400 opacity-100"></div>
            </div>
            The Next Desing
          </div>
          <div className="text-gray-500">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Qui
            laudantium quibusdam repellat aperiam
          </div>

          <div className="mt-4 mb-10 flex justify-center gap-2 lg:justify-normal">
            {dizi.map((item, index) => {
              return (
                <a
                  href="#"
                  key={index}
                  className="flex h-9 w-9 scale-100 cursor-pointer items-center justify-center rounded-full bg-gray-300 text-xl transition-all duration-300 hover:scale-110 hover:bg-blue-500 hover:text-white"
                >
                  {item}
                </a>
              );
            })}
          </div>
        </div>
        <div className="flex w-full justify-around max-lg:flex-col max-lg:text-center lg:flex">
          {Items}
        </div>
      </div>
      {/* bottom */}
      <div className="mt-6 flex justify-between text-sm text-gray-400">
        <div>Compyright @ 2025 codetutorbd.com</div>
        <div>Created my Md al Mamun</div>
      </div>
    </motion.div>
  );
};

export default Footler;
