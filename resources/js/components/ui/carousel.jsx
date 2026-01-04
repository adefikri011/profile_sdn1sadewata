"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

export const Carousel = ({ items }) => {
  const containerRef = useRef(null);

  return (
    <div
      ref={containerRef}
      className="relative flex gap-6 overflow-x-scroll no-scrollbar scroll-smooth py-8"
    >
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="min-w-[300px] max-w-[300px] bg-white border rounded-2xl shadow-sm hover:shadow-lg transition"
        >
          <img
            src={item.image}
            alt={item.title}
            className="h-44 w-full object-cover rounded-t-2xl"
          />
          <div className="p-5">
            <p className="text-xs text-gray-500 mb-2">
              {item.date}
            </p>
            <h4 className="font-semibold text-gray-900 leading-snug line-clamp-2">
              {item.title}
            </h4>
            <p className="mt-2 text-sm text-gray-600 line-clamp-2">
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
