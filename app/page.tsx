
"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import ImageCarousel from "@/components/ImageCarousel";
import PunSection from "@/components/PunSection";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <div className="text-center">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl"
      >
        Tired of endless debates? Settle it with a poll.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-6 text-lg leading-8 text-gray-600"
      >
        OtterPolly helps you create and share simple, beautiful polls in seconds. No more guessing, just clear results.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-10 flex items-center justify-center gap-x-6"
      >
        <Link
          href="/polls/new"
          className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Create a Poll
        </Link>
        <Link href="/features" className="text-sm font-semibold leading-6 text-gray-900">
          Learn more <span aria-hidden="true">→</span>
        </Link>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-16 flow-root sm:mt-24"
      >
        <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
          <ImageCarousel />
        </div>
      </motion.div>
      <PunSection />
      <CTASection />
    </div>
  );
}
