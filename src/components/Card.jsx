import React from 'react';
import { FaRegFileAlt } from 'react-icons/fa';
import { MdDownloading } from 'react-icons/md';
import { IoCloseSharp } from "react-icons/io5";
import { motion } from 'framer-motion';

function Card({ data, reference }) {
  return (
    <motion.div drag dragConstraints={reference} className="relative flex-shrink-0 w-60 h-72 rounded-[40px] bg-zinc-900 text-white px-8 py-10 overflow-hidden">
      <FaRegFileAlt />
      <p className="text-sm leading-tight mt-5 font-semibold">{data.desc}</p>
      
      <div className="footer absolute bottom-0 w-full left-0">
        <div className="flex items-center justify-between px-8 py-3 mb-5">
          <h5>{data.filesize}</h5> 
          <span className="w-7 h-7 bg-zinc-500 rounded-full flex items-center justify-center text-blue-800">
            {data.close ? <IoCloseSharp size="0.7em" color="#fff" /> : <MdDownloading size="0.7em" color="#fff" />}
          </span>
        </div>
        
        {data.tag.isOpen && (
          <div
            className="w-full h-10 flex items-center justify-center rounded-tl-[40px] rounded-tr-[40px]"
            style={{ backgroundColor: `${data.tag.tagColor}-600` }}
          >
            <h5 className="text-white font-semibold">{data.tag.tagTitle}</h5>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default Card;
