// components/ui/Footer.tsx

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Instagram, Sparkles, Heart, Droplet, Linkedin, ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "About Us", href: "/about" },
    { label: "Reviews", href: "/reviews" },
    { label: "Contact", href: "/contact" },
  ];

  const products = [
    { icon: <Droplet className="w-3.5 h-3.5" />, label: "Groundnut Oil" },
    { icon: <Sparkles className="w-3.5 h-3.5" />, label: "Premium Quality" },
    { icon: <Heart className="w-3.5 h-3.5" />, label: "100% Pure & Natural" },
    { icon: <div className="w-2 h-2 bg-[#f5a623] rounded-full" />, label: "Multiple Sizes" },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-[#2d5f3f] via-[#234a32] to-[#1a3626] text-white mt-20 overflow-hidden">
      {/* Decorative Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#f5a623] opacity-5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full translate-y-1/2 -translate-x-1/2" />
        {/* Subtle grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Top Accent Strip */}
      <div className="relative z-10 w-full h-1 bg-gradient-to-r from-transparent via-[#f5a623] to-transparent opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">

        {/* Brand Header — full width above grid */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
          <div className="flex items-center gap-4">
            <h3 className="text-2xl font-black tracking-tight">
              Slim<span className="text-[#f5a623]">Vita</span><span className="text-white">Oil</span>
            </h3>
            <div className="h-4 w-px bg-white/20" />
            <span className="text-gray-400 text-xs italic">Pure · Natural · Cold-Pressed</span>
          </div>

          {/* Social Icons — top right */}
          <div className="flex items-center gap-2">
            <a
              href="https://www.facebook.com/share/1Dg77aVVBh/"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-9 h-9 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center transition-all duration-300 hover:border-[#f5a623] hover:bg-[#f5a623]/15 hover:-translate-y-0.5"
            >
              <Facebook className="w-4 h-4 text-gray-400 group-hover:text-[#f5a623] transition-colors" />
            </a>
            <a
              href="https://www.instagram.com/mahalaxmi_gruh_udhyog_?igsh=OGs3emZxdjZkd2Zz"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-9 h-9 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center transition-all duration-300 hover:border-[#f5a623] hover:bg-[#f5a623]/15 hover:-translate-y-0.5"
            >
              <Instagram className="w-4 h-4 text-gray-400 group-hover:text-[#f5a623] transition-colors" />
            </a>
          </div>
        </div>

        {/* 3-Column Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-[#f5a623] mb-3">
              Quick Links
            </h4>
            <ul className="space-y-1">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between py-1.5 px-3 rounded-xl border border-transparent hover:border-white/8 hover:bg-white/5 transition-all duration-300"
                  >
                    <span className="text-gray-300 group-hover:text-white transition-colors text-sm">
                      {link.label}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-transparent group-hover:text-[#f5a623] transition-all duration-300 -translate-x-1 group-hover:translate-x-0 translate-y-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Products */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-[#f5a623] mb-3">
              Our Products
            </h4>
            <ul className="space-y-1">
              {products.map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2.5 py-1.5 px-3 rounded-xl border border-transparent hover:border-white/8 hover:bg-white/5 transition-all duration-300 group cursor-default"
                >
                  <div className="w-6 h-6 rounded-lg bg-[#f5a623]/10 flex items-center justify-center text-[#f5a623] group-hover:bg-[#f5a623]/20 transition-colors flex-shrink-0">
                    {item.icon}
                  </div>
                  <span className="text-gray-300 group-hover:text-white transition-colors text-sm">
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-[#f5a623] mb-3">
              Contact Us
            </h4>
            <ul className="space-y-1">
              {/* Address */}
              <li className="flex items-start gap-2.5 py-1.5 px-3 rounded-xl border border-transparent hover:border-white/8 hover:bg-white/5 transition-all duration-300 group">
                <div className="flex-shrink-0 w-6 h-6 rounded-lg bg-[#f5a623]/10 flex items-center justify-center mt-0.5 group-hover:bg-[#f5a623]/20 transition-colors">
                  <MapPin className="w-3.5 h-3.5 text-[#f5a623]" />
                </div>
                <span className="text-gray-300 text-xs leading-relaxed group-hover:text-white transition-colors">
                  Ambika Township, Plot No: 210,<br />
                  Meghpar Borichi, Anjar, India
                </span>
              </li>
              {/* Phone */}
              <li className="flex items-center gap-2.5 py-1.5 px-3 rounded-xl border border-transparent hover:border-white/8 hover:bg-white/5 transition-all duration-300 group">
                <div className="flex-shrink-0 w-6 h-6 rounded-lg bg-[#f5a623]/10 flex items-center justify-center group-hover:bg-[#f5a623]/20 transition-colors">
                  <Phone className="w-3.5 h-3.5 text-[#f5a623]" />
                </div>
                <a href="tel:+917863858204" className="text-gray-300 hover:text-[#f5a623] transition-colors text-xs">
                  +91 78638 58204
                </a>
              </li>
              {/* Email */}
              <li className="flex items-center gap-2.5 py-1.5 px-3 rounded-xl border border-transparent hover:border-white/8 hover:bg-white/5 transition-all duration-300 group">
                <div className="flex-shrink-0 w-6 h-6 rounded-lg bg-[#f5a623]/10 flex items-center justify-center group-hover:bg-[#f5a623]/20 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-[#f5a623]" />
                </div>
                <a href="mailto:mahalaxmigruhudhyog2906@gmail.com" className="text-gray-300 hover:text-[#f5a623] transition-colors text-xs break-all">
                  mahalaxmigruhudhyog2906@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-8 pt-4 flex flex-col items-center gap-2">
          {/* Copyright */}
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} <span className="font-bold text-gray-400">SlimVitaOil</span>. All rights reserved.
          </p>

          {/* Designed & Developed by */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-gray-500 text-xs">
            <span>Designed & Developed by</span>
            <span className="text-white/20">|</span>
            <a
              href="https://www.linkedin.com/in/krishnamore19/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-gray-300 hover:text-[#f5a623] transition-colors font-semibold"
            >
              <Linkedin className="w-3 h-3 group-hover:scale-110 transition-transform" />
              Krishna More
            </a>
            <span className="text-white/20">&</span>
            <a
              href="https://www.linkedin.com/in/rishikeshparmar/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-gray-300 hover:text-[#f5a623] transition-colors font-semibold"
            >
              <Linkedin className="w-3 h-3 group-hover:scale-110 transition-transform" />
              Rishikesh Parmar
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};