"use client";

import { motion } from "framer-motion";
import { Menu, X, Home, Info, Star, BookOpen, Layers } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "#home", label: "Home", icon: Home },
    { href: "#about", label: "About", icon: Info },
    { href: "#features", label: "Features", icon: Star },
    { href: "#stories", label: "Stories", icon: BookOpen },
    { href: "#platform", label: "Platform", icon: Layers },
  ];

  return (
    <nav
      className="top-0 left-0 right-0 z-50 w-full 
                 bg-gradient-to-br from-amber-50 via-orange-100 to-amber-50
                 border-b border-amber-300 text-orange-900 shadow-md"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Desktop & Mobile Navigation */}
        <div className="flex items-center justify-between lg:h-14">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-10 mx-auto">
            {navItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="relative flex items-center gap-2 text-orange-900 transition-all duration-300 font-medium py-2 px-4 group text-sm"
              >
                <item.icon className="w-4 h-4 text-orange-700" />
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 group-hover:w-full transition-all duration-300 rounded-full"></span>
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden ml-auto">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-orange-900 cursor-pointer hover:bg-orange-200/30"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{
            height: mobileMenuOpen ? "auto" : 0,
            opacity: mobileMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="lg:hidden overflow-hidden"
        >
          <div className="py-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 text-orange-900 transition-colors font-medium py-3 px-4 text-sm hover:bg-orange-200/30 rounded-md cursor-pointer"
              >
                <item.icon className="w-4 h-4 text-orange-700" />
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </nav>
  );
}

