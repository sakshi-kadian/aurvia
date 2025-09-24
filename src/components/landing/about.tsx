"use client";

import { motion } from "framer-motion";
import { Badge } from "../ui/badge";
import { HandHeart, Quote } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="py-28 relative bg-gradient-to-br from-amber-600 via-amber-100 to-amber-600 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 lg:gap-24 xl:gap-28 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Badge className="bg-orange-200 text-orange-900 border border-orange-300 px-5 py-2 mb-6 text-sm font-semibold rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 inline-flex items-center">
              <HandHeart className="w-5 h-5 mr-2 text-orange-700" />
              Our Mission
            </Badge>

            <h2 className="text-3xl lg:text-5xl font-bold leading-snug mb-6 text-slate-900">
              <span className="text-transparent bg-clip-text bg-orange-900">
                Built with Passion,
              </span>
              <br />
              <span className="text-orange-700">To Connect People</span>
            </h2>

            <p className="text-base lg:text-lg text-slate-700 leading-relaxed tracking-wide mb-8 relative pl-4 border-l-4 border-orange-300 max-w-prose italic">
              Aurvia is a community-driven platform that connects students, universities, clubs,
              and alumni, creating meaningful opportunities for growth and collaboration. Students
              can build genuine friendships, join clubs and interest-based groups, access academic
              support and study resources, and participate in campus events and community activities.
            </p>
          </motion.div>

          {/* Right Quote Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-amber-50/90 to-orange-50/90 backdrop-blur-sm border border-orange-200 rounded-3xl p-8 shadow-xl">
              <Quote className="w-10 h-10 text-orange-600 mb-6" />
              <p className="text-lg text-slate-800 leading-relaxed italic mb-6 font-serif">
                "College should be about more than grades. It should be about finding your people,
                discovering your passions, and building relationships that truly shape your future.
                That's the journey Aurvia is here to create."
              </p>

              <div className="pt-6 border-t border-orange-200/60">
                <div className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-orange-700 to-amber-700 text-sm">
                  From the Founder's Desk
                </div>
                <div className="text-slate-600 text-xs mt-1">
                  A note from the creator of Aurvia
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
