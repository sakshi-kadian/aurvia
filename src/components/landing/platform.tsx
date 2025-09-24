"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, Globe, Calendar, GraduationCap, Rocket } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Platform() {
  const [animatedStats, setAnimatedStats] = useState({
    students: 0,
    organizations: 0,
    events: 0,
    universities: 0,
  });

  const finalStats = {
    students: 50000,
    organizations: 2500,
    events: 12000,
    universities: 150,
  };

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      if (currentStep <= steps) {
        const progress = currentStep / steps;
        const easeOut = 1 - Math.pow(1 - progress, 3);

        setAnimatedStats({
          students: Math.floor(finalStats.students * easeOut),
          organizations: Math.floor(finalStats.organizations * easeOut),
          events: Math.floor(finalStats.events * easeOut),
          universities: Math.floor(finalStats.universities * easeOut),
        });

        currentStep++;
      } else {
        clearInterval(timer);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, []);

  const statsData = [
    {
      number: animatedStats.students,
      label: "Students",
      icon: Users,
      color: "from-red-600 via-orange-400 to-red-600",
    },
    {
      number: animatedStats.organizations,
      label: "Organizations",
      icon: Globe,
      color: "from-red-600 via-orange-400 to-red-600",
    },
    {
      number: animatedStats.events,
      label: "Events",
      icon: Calendar,
      color: "from-red-600 via-orange-400 to-red-600",
    },
    {
      number: animatedStats.universities,
      label: "Universities",
      icon: GraduationCap,
      color: "from-red-600 via-orange-400 to-red-600",
    },
  ];

  return (
    <section
      id="platform"
      className="py-24 relative bg-gradient-to-tr from-amber-600 via-amber-100 to-amber-600 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <Badge className="bg-orange-200 text-orange-900 border border-orange-300 px-5 py-2 mb-6 text-sm font-semibold rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 inline-flex items-center">
            <Rocket className="w-5 h-5 mr-2 text-orange-700" />
            Next-Generation Platform
          </Badge>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-orange-900 mb-4 leading-snug">
            Beyond Traditional
            <br />
            <span className="bg-orange-700 bg-clip-text text-transparent">
              Networking & Collaboration
            </span>
          </h2>

          <p className="text-base md:text-lg text-orange-800 italic max-w-2xl mx-auto leading-relaxed tracking-wide">
            Experience the future of university connections, collaborate in real-time,
            and unlock opportunities that shape your journey
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto"
        >
          {statsData.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-white/20 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center justify-center shadow-md hover:shadow-xl transition-all duration-400 cursor-pointer"
              whileHover={{ scale: 1.03 }}
            >
              <div
                className={`w-14 h-14 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mb-4 shadow-md`}
              >
                <stat.icon className="w-6 h-6 text-white" />
              </div>

              <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-900 via-orange-700 to-amber-900 mb-2">
                {stat.number.toLocaleString()}+
              </div>

              <div className="text-gray-700 font-medium text-sm md:text-base text-center">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
