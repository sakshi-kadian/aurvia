"use client";

import { Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const footerSections = [
    {
      title: "Platform",
      links: ["For Students", "For Clubs", "Universities", "Alumni Network"],
    },
    {
      title: "Resources",
      links: ["Blog", "Help Center", "Success Stories", "Community Guidelines"],
    },
    {
      title: "Company",
      links: ["About Us", "Careers", "Investors", "Contact Us"],
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"],
    },
  ];

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-100 to-amber-50 border-t border-amber-300 text-orange-900">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="py-12 grid grid-cols-1 lg:grid-cols-[280px_repeat(4,1fr)] gap-8 lg:gap-10">
          {/* Brand & Info */}
          <div className="flex flex-col justify-between lg:pr-4">
            <div className="mb-6">
              <h2 className="text-4xl font-bold bg-orange-400 bg-clip-text text-transparent drop-shadow-md mb-4">
                Aurvia
              </h2>

              <p className="text-orange-800 text-base leading-relaxed mb-6">
                Building genuine connections and meaningful communities everywhere.
              </p>

              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-orange-700 text-sm">
                  <MapPin className="w-4 h-4 text-amber-600" />
                  <span>Global Community</span>
                </div>
                <div className="flex items-center space-x-2 text-orange-700 text-sm">
                  <Mail className="w-4 h-4 text-amber-600" />
                  <span>hello@aurvia.com</span>
                </div>
                <div className="flex items-center space-x-2 text-orange-700 text-sm">
                  <Phone className="w-4 h-4 text-amber-600" />
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-3 mt-auto">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-white/80 hover:bg-white rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-md hover:shadow-lg group border border-orange-200/30"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 text-amber-600 group-hover:text-orange-700 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="text-amber-800 font-semibold text-base mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-orange-700 hover:text-amber-700 transition-colors text-sm hover:translate-x-1 transform duration-200 inline-block"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-amber-300/50 py-6 mt-6">
          <div className="flex justify-center items-center">
            <p className="text-orange-700 text-sm text-center">
              &copy; 2024 Aurvia. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

