"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const puns = [
  {
    title: "Arguing with your partner over dinner plans?",
    image: "/images/partner-arguing.jpg",
  },
  {
    title: "Kids can't decide between Disneyland or KFC?",
    image: "/images/kids-choice.jpg",
  },
  {
    title: "Friends debating which movie to watch?",
    image: "/images/friends-movie.jpg",
  },
];

export default function PunSection() {
  return (
    <div className="mt-16 sm:mt-24">
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl text-center"
      >
        Settle any debate, big or small.
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-4 text-xl text-indigo-600 font-semibold text-center"
      >
        Settle it with OtterPoly.
      </motion.p>
      <div className="mt-10 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
        {puns.map((pun, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-full h-64 relative">
              <Image
                src={pun.image}
                alt={pun.title}
                fill
                style={{ objectFit: "cover" }}
                className="rounded-lg shadow-lg"
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold leading-8 text-gray-900">
              {pun.title}
            </h3>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
