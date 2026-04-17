"use client";

// app/contact/page.tsx

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { SlideUp } from "@/components/animations/SlideUp";
import { Phone, Mail, MapPin, Clock, Send, Zap } from "lucide-react";

// WhatsApp SVG Icon Component
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create WhatsApp message
    const whatsappMessage = `*New Contact Request*\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nMessage: ${formData.message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/917863858204?text=${encodedMessage}`, "_blank");
    
    // Reset form
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="relative min-h-screen bg-[#fef9f0] py-12 sm:py-16 md:py-20 overflow-hidden">
      {/* Elegant Background Waves */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="absolute bottom-0 left-0 w-full h-48 sm:h-56 md:h-64 opacity-[0.07]" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="#2d5f3f" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,112C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
        <svg className="absolute top-0 right-0 w-full h-48 sm:h-56 md:h-64 opacity-[0.05]" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="#f5a623" d="M0,160L48,154.7C96,149,192,139,288,154.7C384,171,480,213,576,213.3C672,213,768,171,864,144C960,117,1056,107,1152,122.7C1248,139,1344,181,1392,202.7L1440,224L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
        </svg>
        
        {/* Floating circles */}
        <div className="absolute top-1/4 right-1/4 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-[#2d5f3f] opacity-[0.04] rounded-full blur-3xl" style={{animation: 'float 8s ease-in-out infinite'}} />
        <div className="absolute bottom-1/3 left-1/4 w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 bg-[#f5a623] opacity-[0.05] rounded-full blur-3xl" style={{animation: 'float 10s ease-in-out infinite', animationDelay: '1s'}} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Creative Header */}
        <SlideUp>
          <div className="text-center mb-12 sm:mb-14 md:mb-16">
            <div className="inline-block mb-4 sm:mb-6">
              <div className="flex items-center gap-2 sm:gap-3 bg-white px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg border-2 border-[#f5a623]/20">
                <span className="w-2 h-2 bg-[#25D366] rounded-full animate-pulse" />
                <span className="text-xs sm:text-sm font-bold text-[#2d5f3f] uppercase tracking-wider">We're Here to Help</span>
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6 text-[#1a1a1a] px-4">
              Let's Start a
              <span className="block text-[#2d5f3f] mt-2">Conversation</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed px-4">
              Have questions about our oils? We'd love to hear from you.
            </p>
          </div>
        </SlideUp>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Contact Form - Takes 2 columns on large screens */}
          <SlideUp delay={0.1} className="lg:col-span-2">
            <div className="relative bg-white rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 md:p-12 border border-gray-100">
              {/* Decorative corner gradient */}
              <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-gradient-to-bl from-[#f5a623]/10 to-transparent rounded-2xl sm:rounded-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-gradient-to-tr from-[#2d5f3f]/10 to-transparent rounded-2xl sm:rounded-3xl pointer-events-none" />
              
              <div className="relative">
                <div className="mb-6 sm:mb-8">
                  <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-2">Send Us a Message</h2>
                  <p className="text-sm sm:text-base text-gray-600">Fill out the form below and we'll get back to you soon</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                  <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
                    <Input
                      label="Full Name"
                      type="text"
                      name="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />

                    <Input
                      label="Phone Number"
                      type="tel"
                      name="phone"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <Input
                    label="Email Address"
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                  <Textarea
                    label="Your Message"
                    name="message"
                    placeholder="Tell us what you'd like to know..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    required
                  />

                  <div className="flex items-center gap-4 pt-2 sm:pt-4">
                    <button
                      type="submit" 
                      className="flex-1 relative bg-gradient-to-r from-[#25D366] to-[#1da851] text-white font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 group overflow-hidden"
                    >
                      <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                      <span className="relative flex items-center justify-center gap-2 text-sm sm:text-base">
                        <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span className="hidden sm:inline">Send via WhatsApp</span>
                        <span className="sm:hidden">Send Message</span>
                        <Send className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </SlideUp>

          {/* Contact Info Sidebar - Takes 1 column */}
          <SlideUp delay={0.2} className="lg:col-span-1">
            <div className="space-y-6">
              {/* Contact Cards */}
              <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 border border-gray-100">
                <h3 className="text-xl sm:text-2xl font-black text-[#1a1a1a] mb-5 sm:mb-6">Contact Info</h3>
                
                <div className="space-y-4 sm:space-y-6">
                  {/* Phone */}
                  <div className="group">
                    <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl hover:bg-[#fef9f0] transition-colors">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#2d5f3f] to-[#234a32] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                        <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5 sm:mb-1">Phone</p>
                        <p className="text-sm sm:text-base font-bold text-[#1a1a1a]">+91 78638 58204</p>
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="group">
                    <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl hover:bg-[#fef9f0] transition-colors">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#f5a623] to-[#d98e1a] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                        <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5 sm:mb-1">Email</p>
                        <p className="text-xs sm:text-sm font-bold text-[#1a1a1a] break-all">mahalaxmigruhudhyog2906@gmail.com</p>
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="group">
                    <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl hover:bg-[#fef9f0] transition-colors">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#2d5f3f] to-[#1a3626] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                        <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5 sm:mb-1">Location</p>
                        <p className="text-xs sm:text-sm font-bold text-[#1a1a1a] leading-relaxed">
                          Ambika Township, Plot No: 210, Meghpar Borichi, Anjar, India
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="group">
                    <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl hover:bg-[#fef9f0] transition-colors">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#2d5f3f] to-[#234a32] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                        <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5 sm:mb-1">Hours</p>
                        <p className="text-xs sm:text-sm font-bold text-[#1a1a1a]">Mon-Sat, 9 AM - 6 PM</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp Quick Access */}
              <div className="relative bg-gradient-to-br from-[#25D366] via-[#25D366] to-[#1da851] text-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-white/10 rounded-full -translate-y-12 translate-x-12 sm:-translate-y-16 sm:translate-x-16" />
                <div className="absolute bottom-0 left-0 w-20 h-20 sm:w-24 sm:h-24 bg-white/10 rounded-full translate-y-10 -translate-x-10 sm:translate-y-12 sm:-translate-x-12" />
                
                <div className="relative">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-sm rounded-xl sm:rounded-2xl flex items-center justify-center mb-4">
                    <WhatsAppIcon className="w-8 h-8 sm:w-9 sm:h-9" />
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-black mb-2 sm:mb-3">Chat on WhatsApp</h3>
                  <p className="text-sm sm:text-base text-white/90 mb-5 sm:mb-6 leading-relaxed">
                    Get instant answers to your questions. We're just a message away!
                  </p>
                  
                  <a href="https://wa.me/917863858204" target="_blank" rel="noopener noreferrer">
                    <button className="w-full bg-white text-[#25D366] hover:bg-gray-50 font-bold py-3 sm:py-3.5 px-5 sm:px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group text-sm sm:text-base">
                      <Zap className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span>Start Chat Now</span>
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </SlideUp>
        </div>

        {/* Trust Section */}
        <SlideUp delay={0.3}>
          <div className="mt-12 sm:mt-14 md:mt-16 text-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-8 bg-white px-6 sm:px-8 py-6 rounded-xl sm:rounded-2xl shadow-lg w-full sm:w-auto max-w-2xl">
              <div className="w-full sm:w-auto">
                <div className="text-2xl sm:text-3xl font-black text-[#2d5f3f]">24hrs</div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">Response Time</div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-gray-300" />
              <div className="w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0">
                <div className="text-2xl sm:text-3xl font-black text-[#2d5f3f]">100%</div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">Satisfaction</div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-gray-300" />
              <div className="w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0">
                <div className="text-2xl sm:text-3xl font-black text-[#2d5f3f]">250+</div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">Happy Customers</div>
              </div>
            </div>
          </div>
        </SlideUp>
      </div>
    </div>
  );
}