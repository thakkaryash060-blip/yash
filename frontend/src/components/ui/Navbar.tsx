"use client";

// components/ui/Navbar.tsx - FIXED HYDRATION ISSUE

import React, { useState, useEffect, useCallback, memo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ShoppingCart, Sparkles } from "lucide-react";
import { useCart } from "@/hooks/useCart";

const NavLink = memo(({ name, href, onClick }: { name: string; href: string; onClick?: () => void }) => (
  <Link
    href={href}
    className="relative px-5 py-2.5 text-gray-700 hover:text-[#2d5f3f] font-bold text-sm transition-all duration-300 group rounded-lg hover:bg-[#fef9f0]"
    onClick={onClick}
  >
    {name}
    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#2d5f3f] to-[#f5a623] group-hover:w-3/4 transition-all duration-300 rounded-full"></span>
  </Link>
));

NavLink.displayName = 'NavLink';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { itemCount } = useCart();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About", href: "/about" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
  ];

  // Fix hydration by only showing cart count after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  // Optimize scroll handler with throttling
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const handleScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setScrolled(window.scrollY > 10);
      }, 10);
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <nav className={`bg-white sticky top-0 z-50 transition-all duration-300 border-b ${scrolled ? "shadow-xl border-gray-200" : "shadow-md border-gray-100"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <div className="relative h-[140px] sm:h-[160px]" style={{ width: 'auto' }}>
              <Image
                src="/images/79.png"
                alt="SlimVitaOil - Natural Cooking Oil"
                width={500}
                height={180}
                className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                priority
                sizes="(max-width: 640px) 140px, 160px"
                quality={90}
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <NavLink key={link.name} name={link.name} href={link.href} />
            ))}

            {/* Cart Icon - Fixed Hydration */}
            <Link href="/cart" className="relative ml-3 group">
              <div className="relative p-3 bg-gradient-to-br from-[#2d5f3f] to-[#234a32] hover:from-[#f5a623] hover:to-[#d98e1a] rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl">
                <ShoppingCart className="w-5 h-5 text-white transition-transform group-hover:scale-110" />
                {mounted && itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#f5a623] group-hover:bg-white group-hover:text-[#2d5f3f] text-white text-xs font-black rounded-full min-w-[22px] h-[22px] flex items-center justify-center px-1.5 shadow-lg border-2 border-white">
                    {itemCount}
                  </span>
                )}
              </div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <Link href="/cart" className="relative group">
              <div className="relative p-2.5 bg-gradient-to-br from-[#2d5f3f] to-[#234a32] rounded-xl shadow-md">
                <ShoppingCart className="w-5 h-5 text-white" />
                {mounted && itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#f5a623] text-white text-xs font-black rounded-full min-w-[20px] h-[20px] flex items-center justify-center px-1 shadow-lg border-2 border-white">
                    {itemCount}
                  </span>
                )}
              </div>
            </Link>
            
            <button
              onClick={toggleMenu}
              className="p-2.5 text-white bg-gradient-to-br from-[#2d5f3f] to-[#234a32] rounded-xl hover:from-[#f5a623] hover:to-[#d98e1a] focus:outline-none transition-all duration-300 shadow-md"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Optimized */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ willChange: isOpen ? 'max-height, opacity' : 'auto' }}
      >
        <div className="bg-gradient-to-br from-[#fef9f0] via-white to-[#fef9f0] border-t border-gray-200 px-4 pt-4 pb-6 space-y-2">
          {navLinks.map((link, index) => (
            <Link
              key={link.name}
              href={link.href}
              className={`block px-5 py-3.5 rounded-xl text-gray-700 hover:bg-gradient-to-r hover:from-[#2d5f3f] hover:to-[#234a32] hover:text-white font-bold transition-all duration-300 transform hover:translate-x-1 hover:shadow-lg ${
                isOpen ? 'animate-slideIn' : ''
              }`}
              onClick={closeMenu}
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              <div className="flex items-center gap-2">
                <span>{link.name}</span>
                {link.name === "Products" && (
                  <Sparkles className="w-3.5 h-3.5 text-[#f5a623]" />
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};