"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, CheckCircle, Award, Users, Briefcase } from "lucide-react";

export default function Stories() {
  const testimonials = [
    {
      quote:
        "Aurvia's AI recommendations led me to the robotics lab that changed my life. I'm now working on autonomous vehicles at Tesla.",
      author: "Sarah Chen",
      role: "Robotics Engineer, Mercedes-Benz",
      outcome: "Landed Dream Job",
      category: "Career",
      icon: Briefcase,
    },
    {
      quote:
        "The mentorship connections through Aurvia directly led to my Goldman Sachs internship. Life-changing platform.",
      author: "Eliza Kim",
      role: "Investment Banking Analyst, Goldman Sachs",
      outcome: "Elite Internship",
      category: "Finance",
      icon: Users,
    },
    {
      quote:
        "Through Aurvia, I found my co-founder and we raised $2M in seed funding. The networking here is unparalleled.",
      author: "Darian Maroni",
      role: "CEO & Founder, TechFlow",
      outcome: "Started Unicorn",
      category: "Entrepreneurship",
      icon: Award,
    },
    {
      quote:
        "I was feeling lost in my first year. Aurvia helped me find the Robotics Club, where I met my best friends and discovered my passion for AI.",
      author: "Maria Rodriguez",
      role: "Software Engineer, Google",
      outcome: "Found Purpose",
      category: "Personal",
      icon: Heart,
    },
    {
      quote:
        "As an international student, I felt like an outsider. Aurvia's Cultural Exchange Club helped me find my place and my voice.",
      author: "Juliette Ferrars",
      role: "UN Youth Ambassador",
      outcome: "Global Impact",
      category: "Leadership",
      icon: Award,
    },
    {
      quote:
        "Starting college during COVID was incredibly isolating. Through Aurvia, I found a study group that became my chosen family.",
      author: "Xavier West",
      role: "Founder, EduTech Startup",
      outcome: "Built Community",
      category: "Connection",
      icon: Users,
    },
  ];

  return (
    <section
      id="stories"
      className="py-24 relative bg-gradient-to-br from-amber-600 via-amber-100 to-amber-600 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 lg:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <Badge className="bg-orange-200 text-orange-900 border border-orange-300 px-5 py-2 mb-6 text-sm font-semibold rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 inline-flex items-center">
            <Heart className="w-5 h-5 mr-2 text-orange-700" />
            Stories That Matter
          </Badge>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-orange-900 mb-4 leading-snug">
            Success Stories From
            <br />
            <span className="bg-orange-700 bg-clip-text text-transparent">
              Our Community
            </span>
          </h2>

          <p className="text-base md:text-lg text-orange-800 italic max-w-2xl mx-auto leading-relaxed tracking-wide">
            Real students, real connections, real transformations. See how Aurvia
            has changed lives and opened doors to incredible opportunities.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                scale: 1.02,
                y: -2,
                transition: { duration: 0.25, ease: "easeOut" },
              }}
              className="group cursor-pointer"
            >
              <Card className="relative p-6 border border-amber-100 bg-amber-50/90 backdrop-blur-sm rounded-2xl hover:shadow-xl hover:shadow-amber-200/40 transition-all duration-400 h-full overflow-hidden">
                <div className="relative z-10 flex flex-col h-full">
                  {/* Category Badge */}
                  <div className="flex items-center justify-start mb-4">
                    <Badge className="bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 border-amber-200 text-[9px] px-2 py-0.5 inline-flex items-center">
                      <testimonial.icon className="w-3 h-3 mr-1 text-amber-700" />
                      {testimonial.category}
                    </Badge>
                  </div>

                  {/* Quote */}
                  <div className="flex-1 mb-6">
                    <blockquote className="text-amber-700 text-sm leading-relaxed italic">
                      "{testimonial.quote}"
                    </blockquote>
                  </div>

                  {/* Author Section */}
                  <div className="space-y-4">
                    <div className="flex flex-col">
                      <div className="font-semibold text-amber-900 text-sm">
                        {testimonial.author}
                      </div>
                      <div className="text-amber-700 text-xs">
                        {testimonial.role}
                      </div>
                    </div>

                    {/* Outcome Badge */}
                    <Badge className="w-full justify-center bg-gradient-to-r from-amber-50 via-orange-50 to-rose-50 text-amber-800 border-amber-200/50 py-1.5 text-xs font-medium shadow-md rounded-xl inline-flex items-center">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      {testimonial.outcome}
                    </Badge>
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
