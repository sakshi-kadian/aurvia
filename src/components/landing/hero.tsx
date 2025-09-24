"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-6 pt-14 sm:pt-18 lg:pt-20 pb-24 sm:pb-28 lg:pb-36">
      <div className="absolute inset-0">
        <div
          className="w-full h-full"
          style={{
            background:
              "radial-gradient(circle at center, rgba(255,245,220,0.9) 0%, rgba(255,200,120,0.5) 40%, rgba(255,140,0,0.9) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Brand Name */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-12 sm:mb-14 lg:mb-16">
          <h1 className="text-6xl sm:text-7xl lg:text-[9rem] font-extrabold tracking-tight text-transparent bg-clip-text bg-orange-400 drop-shadow-md">
            Aurvia
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-base sm:text-xl lg:text-2xl font-semibold bg-amber-500 bg-clip-text text-transparent mb-5 sm:mb-7 lg:mb-9 tracking-wide">
          Connecting Communities and Opportunities
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="italic text-amber-900/90 max-w-2xl mx-auto mb-10 sm:mb-12 lg:mb-14 leading-relaxed text-sm sm:text-base lg:text-lg">
          A platform that bridges people, passions, and possibilities through
          meaningful connections and authentic community building.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex justify-center">
          <Link href="/auth" aria-label="Get started with Aurvia">
            <Button className="cursor-pointer bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 hover:from-red-600 hover:via-amber-600 hover:to-red-600 text-white text-lg sm:text-xl lg:text-2xl px-10 sm:px-14 lg:px-20 py-5 sm:py-6 lg:py-7 rounded-2xl shadow-xl font-semibold transform transition-all duration-200 hover:scale-105 hover:-translate-y-1">
              Get Started
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

