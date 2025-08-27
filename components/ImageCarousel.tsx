"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const images = [
  "/images/casting votes.jpg",
  "/images/poll.jpg",
  "/images/voters_with_voting_papers.png",
];

const variants = {
  enter: (direction: number) => {
    return {
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    };
  },
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => {
    return {
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    };
  },
};

export default function ImageCarousel() {
  const [[page, direction], setPage] = useState([0, 0]);

  const imageIndex = Math.abs(page % images.length);

  const paginate = useCallback(
    (newDirection: number) => {
      setPage([page + newDirection, newDirection]);
    },
    [page]
  );

  useEffect(() => {
    const interval = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(interval);
  }, [paginate]);

  return (
    <div className="relative h-96 w-full flex items-center justify-center overflow-hidden">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={page}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          className="h-full w-full"
        >
          <Image
            src={images[imageIndex]}
            alt="Carousel image"
            fill
            style={{ objectFit: "cover" }}
            className="rounded-md shadow-2xl ring-1 ring-gray-900/10"
          />
        </motion.div>
      </AnimatePresence>
      <div
        className="absolute top-1/2 right-4 transform -translate-y-1/2 cursor-pointer bg-black bg-opacity-50 text-white p-2 rounded-full"
        onClick={() => paginate(1)}
      >
        {"‣"}
      </div>
      <div
        className="absolute top-1/2 left-4 transform -translate-y-1/2 cursor-pointer bg-black bg-opacity-50 text-white p-2 rounded-full"
        onClick={() => paginate(-1)}
      >
        {"‣"}
      </div>
    </div>
  );
}
