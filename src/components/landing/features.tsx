"use client";

import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { motion } from "framer-motion";
import {
  Users,
  BookOpen,
  GraduationCap,
  Compass,
  Lightbulb,
  Sparkles,
} from "lucide-react";

const realFeatures = [
  {
    icon: Users,
    title: "Find Your People",
    description:
      "Discover people who share your passions and build friendships that will be memorable for life.",
    color: "from-orange-500 via-amber-500 to-orange-500",
    bgColor: "from-amber-50/90 to-orange-50/80",
    features: ["AI-powered matching", "Interest-based groups", "Campus events", "Study buddies"],
  },
  {
    icon: GraduationCap,
    title: "Real Campus Life",
    description:
      "Step into the heart of campus life with events, clubs and gatherings that make college truly exciting.",
    color: "from-orange-500 via-amber-500 to-orange-500",
    bgColor: "from-amber-50/90 to-orange-50/80",
    features: ["Event discovery", "Club activities", "Social meetups", "Campus news"],
  },
  {
    icon: BookOpen,
    title: "Study Together",
    description:
      "Learn, share and grow with peers who inspire you as challenges turn into achievements together.",
    color: "from-orange-500 via-amber-500 to-orange-500",
    bgColor: "from-amber-50/90 to-orange-50/80",
    features: ["Study groups", "Note sharing", "Peer tutoring", "Academic resources"],
  },
  {
    icon: Compass,
    title: "Navigate Your Future",
    description:
      "Explore new paths with guidance from those who have been there and discover new opportunities.",
    color: "from-orange-500 via-amber-500 to-orange-500",
    bgColor: "from-amber-50/90 to-orange-50/80",
    features: ["Alumni network", "Career guidance", "Internship matching", "Industry insights"],
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-24 relative bg-gradient-to-tr from-amber-600 via-amber-100 to-amber-600 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="bg-orange-200 text-orange-900 border border-orange-300 px-5 py-2 mb-4 text-sm font-semibold rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 inline-flex items-center">
            <Lightbulb className="w-5 h-5 mr-2 text-orange-700" />
            How Aurvia Helps
          </Badge>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-orange-900 mb-4 leading-snug">
            Everything You Need To
            <br />
            <span className="bg-orange-700 bg-clip-text text-transparent">
              Thrive in College
            </span>
          </h2>

          <p className="text-base md:text-lg text-orange-800 italic max-w-2xl mx-auto leading-relaxed tracking-wide">
            From finding study buddies to discovering your passion, Aurvia provides the tools and
            connections you need for a fulfilling college experience.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {realFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.025,
                y: -3,
                transition: { duration: 0.25 },
              }}
              className="group cursor-pointer"
            >
              <Card
                className={`relative p-8 border border-orange-200/60 hover:border-orange-300/80 transition-all duration-400 hover:shadow-xl hover:shadow-orange-200/30 bg-gradient-to-br ${feature.bgColor} backdrop-blur-sm rounded-2xl overflow-hidden h-full transform`}
              >
                {/* Icon */}
                <div
                  className={`absolute top-5 right-5 w-12 h-12 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
                >
                  <feature.icon className="w-5 h-5 text-white" />
                </div>

                {/* Content */}
                <div className="relative z-10 mt-2 pr-12">
                  <h3 className="text-lg md:text-xl font-bold text-orange-800 mb-3 group-hover:text-orange-900 transition-colors leading-snug">
                    {feature.title}
                  </h3>

                  <p className="text-sm md:text-base text-orange-700 leading-relaxed mb-4 group-hover:text-orange-800 transition-colors tracking-wide">
                    {feature.description}
                  </p>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                    {feature.features.map((featureItem, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Sparkles className="w-4 h-4 text-orange-500 group-hover:text-orange-600 transition-colors flex-shrink-0" />
                        <span className="text-sm text-orange-700 group-hover:text-orange-800 transition-colors font-medium">
                          {featureItem}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

