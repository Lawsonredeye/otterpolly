"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function CTASection() {
  return (
    <div className="bg-white mt-16 sm:mt-24">
      <div className="mx-auto max-w-7xl py-12 px-6 lg:px-8 lg:py-24">
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
            className="space-y-5 sm:mx-auto sm:max-w-xl sm:space-y-4 lg:max-w-5xl text-center"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to get started?
            </h2>
            <p className="text-xl text-gray-500">
              Create your first poll in seconds. It&apos;s free and easy to use.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href="/auth#signup"
                className="rounded-md bg-slido-blue px-8 py-3 text-base font-medium text-black-300 shadow-sm hover:bg-slido-blue/80"
              >
                Create your free polls now
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
