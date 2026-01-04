"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function AppleCardsCarousel({ items }) {
  return (
    <div className="relative w-full overflow-hidden py-20">
      <div className="flex gap-6 px-6 overflow-x-auto no-scrollbar">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.04 }}
            className={cn(
              "relative min-w-[320px] max-w-[320px] h-[420px]",
              "rounded-3xl overflow-hidden bg-black text-white",
              "shadow-xl"
            )}
          >
            <img
              src={item.image}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/50" />

            <div className="relative z-10 p-6 h-full flex flex-col justify-end">
              <p className="text-sm opacity-80 mb-2">
                {item.date}
              </p>
              <h3 className="text-xl font-semibold leading-tight">
                {item.title}
              </h3>
              <p className="text-sm opacity-90 mt-2 line-clamp-3">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
