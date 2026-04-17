// app/about/page.tsx

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SlideUp } from "@/components/animations/SlideUp";
import { FadeIn } from "@/components/animations/FadeIn";
import { Leaf, Heart, Award, Users, Sparkles, CheckCircle, Droplet, ShieldCheck, Quote, Target, Zap, TrendingUp } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "100% Natural",
      description: "We use traditional cold-press methods to extract pure, chemical-free oils that retain all natural nutrients and flavors.",
      color: "from-[#2d5f3f] to-[#234a32]",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Quality First",
      description: "Every batch is carefully tested to ensure the highest quality standards and purity for your family's health.",
      color: "from-[#f5a623] to-[#d98e1a]",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Traditional Methods",
      description: "Using time-tested techniques passed down through generations to preserve the authentic taste and nutrition.",
      color: "from-[#2d5f3f] to-[#234a32]",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Customer Satisfaction",
      description: "Your trust and satisfaction are our top priorities. We're committed to delivering excellence with every order.",
      color: "from-[#f5a623] to-[#d98e1a]",
    },
  ];

  const highlights = [
    "Cold-pressed traditional method",
    "No chemicals or preservatives",
    "Sourced from local farmers",
    "Fresh on demand",
    "Lab tested for purity",
    "Delivered to your doorstep",
  ];

  const team = [
    {
      name: "Rajeshbhai Thakkar",
      role: "Founder",
      image: "/images/team/r.png",
      quote: "Quality is not an act, it is a habit. Every drop of oil we produce carries our commitment to purity and excellence.",
      color: "from-[#2d5f3f] to-[#234a32]",
    },
    {
      name: "Dharmikbhai Thakkar",
      role: "Co-Founder",
      image: "/images/team/d.png",
      quote: "Nature provides the best ingredients. Our role is to preserve their goodness and deliver it to your family with love.",
      color: "from-[#f5a623] to-[#d98e1a]",
    },
    {
      name: "Yash Thakkar",
      role: "Co-Founder",
      image: "/images/team/t.png",
      quote: "Building relationships with local farmers and ensuring timely delivery is not just business—it's our promise to every family we serve.",
      color: "from-[#2d5f3f] to-[#234a32]",
    },
  ];

  const journey = [
    {
      year: "Nov 2025",
      title: "The Vision",
      description: "Founded with a mission to bring traditional cold-pressed oils to health-conscious families who value purity.",
      icon: <Sparkles className="w-6 h-6" />,
    },
    {
      year: "Dec 2025",
      title: "First Batch",
      description: "Successfully launched our first production batch and received overwhelming positive feedback from early customers.",
      icon: <Droplet className="w-6 h-6" />,
    },
    {
      year: "Jan 2026",
      title: "Growing Trust",
      description: "Expanded our customer base through word-of-mouth referrals and established partnerships with local farmers.",
      icon: <TrendingUp className="w-6 h-6" />,
    },
    {
      year: "Feb 2026",
      title: "Today & Beyond",
      description: "Serving a growing community of families with fresh, pure oils while planning exciting new product launches.",
      icon: <Target className="w-6 h-6" />,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Compact Story-Focused Design */}
      <section className="relative bg-white overflow-hidden py-12">
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232d5f3f' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top badge */}
          <FadeIn>
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2d5f3f] to-[#234a32] text-white px-5 py-2 rounded-full shadow-lg">
                <Leaf className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">About SlimVitaOil</span>
              </div>
            </div>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-10 items-start">
            {/* Left Side - Story Content */}
            <FadeIn>
              <div className="space-y-5">
                <div className="space-y-3">
                  <h1 className="text-4xl md:text-5xl font-black leading-tight text-[#1a1a1a]">
                    Our Story of
                    <span className="block text-[#2d5f3f] mt-1">Purity & Trust</span>
                  </h1>
                  
                  <div className="h-1 w-20 bg-gradient-to-r from-[#f5a623] to-transparent rounded-full" />
                </div>

                <div className="space-y-4 text-base text-gray-700 leading-relaxed">
                  <p>
                    Born from a passion for <span className="font-bold text-[#2d5f3f]">pure, natural living</span>, SlimVitaOil began as a humble venture to bring authentic cold-pressed oils to families who value health and quality.
                  </p>
                  
                  <p>
                    We've stayed true to our roots—using <span className="font-bold text-[#2d5f3f]">traditional methods</span>, never compromising on quality, and always putting your family's health first.
                  </p>
                </div>

                {/* Mission Statement Box - Compact */}
                <div className="bg-gradient-to-br from-[#fef9f0] to-white p-5 rounded-xl border-2 border-[#f5a623]/20 shadow-lg">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-[#f5a623] to-[#d98e1a] rounded-lg flex items-center justify-center">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#1a1a1a] mb-1">Our Mission</h3>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        To provide every family with access to pure, natural oils that nourish the body and honor tradition.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Right Side - Compact Stats & Features */}
            <FadeIn delay={0.2}>
              <div className="space-y-6">
                {/* Stats Grid - Smaller */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-[#2d5f3f] to-[#234a32] text-white p-5 rounded-2xl shadow-lg transform hover:scale-105 transition-transform">
                    <div className="text-3xl font-black mb-1">3+</div>
                    <div className="text-xs uppercase tracking-wider opacity-90">Months Strong</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-[#f5a623] to-[#d98e1a] text-white p-5 rounded-2xl shadow-lg transform hover:scale-105 transition-transform">
                    <div className="text-3xl font-black mb-1">250+</div>
                    <div className="text-xs uppercase tracking-wider opacity-90">Happy Families</div>
                  </div>
                  
                  <div className="bg-white border-2 border-[#2d5f3f] p-5 rounded-2xl shadow-lg transform hover:scale-105 transition-transform">
                    <div className="text-3xl font-black text-[#2d5f3f] mb-1">100%</div>
                    <div className="text-xs uppercase tracking-wider text-gray-700 font-bold">Pure</div>
                  </div>
                  
                  <div className="bg-white border-2 border-[#f5a623] p-5 rounded-2xl shadow-lg transform hover:scale-105 transition-transform">
                    <div className="text-3xl font-black text-[#f5a623] mb-1">0%</div>
                    <div className="text-xs uppercase tracking-wider text-gray-700 font-bold">Chemicals</div>
                  </div>
                </div>

                {/* Feature Highlights - Compact */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5">
                  <h3 className="text-lg font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#f5a623]" />
                    What Sets Us Apart
                  </h3>
                  
                  <div className="space-y-3">
                    {[
                      { icon: <Leaf className="w-4 h-4" />, text: "Traditional cold-press methods" },
                      { icon: <Heart className="w-4 h-4" />, text: "No chemicals or preservatives" },
                      { icon: <Award className="w-4 h-4" />, text: "Lab-tested for purity" },
                      { icon: <Users className="w-4 h-4" />, text: "Direct from source to you" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-[#fef9f0] rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-[#2d5f3f] to-[#234a32] rounded-lg flex items-center justify-center text-white">
                          {item.icon}
                        </div>
                        <span className="text-sm text-gray-800 font-semibold">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Meet Our Founders Section - Unique Design */}
      <section className="py-24 bg-gradient-to-br from-[#fef9f0] to-white relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5">
          <div className="absolute top-20 right-20 w-64 h-64 bg-[#2d5f3f] rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-64 h-64 bg-[#f5a623] rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SlideUp>
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md mb-6">
                <Users className="w-4 h-4 text-[#2d5f3f]" />
                <span className="text-sm font-bold text-[#2d5f3f] uppercase tracking-wide">The Visionaries</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 text-[#1a1a1a]">
                Meet Our <span className="text-[#2d5f3f]">Founders</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                The passionate minds behind SlimVitaOil's commitment to purity and excellence
              </p>
            </div>
          </SlideUp>

          <div className="grid lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <SlideUp key={index} delay={index * 0.2}>
                <div className="group relative">
                  {/* Card */}
                  <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-[#2d5f3f]/20 transition-all duration-500 hover:-translate-y-2">
                    {/* Gradient Header */}
                    <div className={`h-32 bg-gradient-to-br ${member.color} relative overflow-hidden`}>
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white rounded-full blur-2xl" />
                      </div>
                      <div className="absolute top-4 right-4">
                        <Quote className="w-12 h-12 text-white opacity-30" />
                      </div>
                    </div>

                    {/* Image Container */}
                    <div className="relative px-8 -mt-20 mb-6">
                      <div className="relative w-40 h-40 mx-auto">
                        <div className="w-full h-full rounded-full border-8 border-white shadow-2xl overflow-hidden bg-gray-100">
                          <Image
                            src={member.image}
                            alt={member.name}
                            width={160}
                            height={160}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        {/* Status indicator */}
                        <div className="absolute bottom-2 right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white shadow-lg" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="px-8 pb-8 text-center">
                      <h3 className="text-2xl font-black text-[#1a1a1a] mb-1">
                        {member.name}
                      </h3>
                      <p className={`text-sm font-bold bg-gradient-to-r ${member.color} bg-clip-text text-transparent uppercase tracking-wider mb-6`}>
                        {member.role}
                      </p>

                      {/* Quote */}
                      <div className="relative">
                        <div className="absolute -top-2 -left-2">
                          <Quote className="w-8 h-8 text-[#f5a623] opacity-20" />
                        </div>
                        <p className="text-gray-700 italic leading-relaxed text-base relative z-10 px-4">
                          "{member.quote}"
                        </p>
                      </div>
                    </div>

                    {/* Decorative corner */}
                    <div className={`absolute top-0 left-0 w-20 h-20 bg-gradient-to-br ${member.color} opacity-10 rounded-br-full`} />
                  </div>
                </div>
              </SlideUp>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideUp>
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2 bg-[#fef9f0] px-4 py-2 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-[#f5a623]" />
                <span className="text-sm font-bold text-[#f5a623] uppercase tracking-wide">Our Journey</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black mb-4 text-[#1a1a1a]">
                The SlimVitaOil Journey
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                From a passionate vision to a growing community of health-conscious families
              </p>
            </div>
          </SlideUp>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#2d5f3f] via-[#f5a623] to-[#2d5f3f] transform -translate-x-1/2" />

            <div className="space-y-16">
              {journey.map((milestone, index) => (
                <SlideUp key={index} delay={index * 0.1}>
                  <div className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Content */}
                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}>
                      <div className={`inline-block bg-gradient-to-br ${index % 2 === 0 ? 'from-[#2d5f3f] to-[#234a32]' : 'from-[#f5a623] to-[#d98e1a]'} text-white px-4 py-2 rounded-full mb-4`}>
                        <span className="text-sm font-bold uppercase tracking-wider">{milestone.year}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-[#1a1a1a] mb-3">{milestone.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                    </div>

                    {/* Center icon */}
                    <div className={`flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-br ${index % 2 === 0 ? 'from-[#2d5f3f] to-[#234a32]' : 'from-[#f5a623] to-[#d98e1a]'} flex items-center justify-center text-white shadow-2xl z-10 border-8 border-white`}>
                      {milestone.icon}
                    </div>

                    {/* Spacer */}
                    <div className="flex-1 hidden md:block" />
                  </div>
                </SlideUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-[#fef9f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideUp>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full mb-6 shadow-md">
                <ShieldCheck className="w-4 h-4 text-[#2d5f3f]" />
                <span className="text-sm font-bold text-[#2d5f3f] uppercase tracking-wide">Our Foundation</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black mb-4 text-[#1a1a1a]">Core Values</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                These principles guide everything we do, from sourcing to delivery
              </p>
            </div>
          </SlideUp>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <SlideUp key={index} delay={index * 0.1}>
                <div className="group bg-white p-8 md:p-10 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                  <div className="flex items-start gap-6">
                    <div className={`flex-shrink-0 w-20 h-20 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      {value.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3 text-[#1a1a1a] group-hover:text-[#2d5f3f] transition-colors">
                        {value.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </div>
              </SlideUp>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideUp>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-[#fef9f0] px-4 py-2 rounded-full mb-6">
                <CheckCircle className="w-4 h-4 text-[#2d5f3f]" />
                <span className="text-sm font-bold text-[#2d5f3f] uppercase tracking-wide">Why Us</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black mb-4 text-[#1a1a1a]">Why Choose Us</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Quality you can trust, purity you can taste
              </p>
            </div>
          </SlideUp>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((highlight, index) => (
              <SlideUp key={index} delay={index * 0.05}>
                <div className="group flex items-center gap-4 bg-gradient-to-br from-[#fef9f0] to-white p-6 rounded-2xl hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#2d5f3f] to-[#234a32] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-gray-800 font-bold text-lg">{highlight}</span>
                </div>
              </SlideUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-[#2d5f3f] via-[#234a32] to-[#1a3626] text-white overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#f5a623] rounded-full blur-3xl animate-float" />
          <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#f5a623] rounded-full blur-3xl animate-float-delay" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <SlideUp>
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-[#f5a623] px-4 py-2 rounded-full">
                <Sparkles className="w-4 h-4 text-white" />
                <span className="text-sm font-bold text-white uppercase tracking-wide">Start Your Journey</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-black leading-tight">
                Experience the Difference
              </h2>
              
              <p className="text-xl text-gray-100 leading-relaxed max-w-2xl mx-auto">
                Join our growing community of families who trust SlimVitaOil for pure, natural cooking oils
              </p>
              
              <div className="pt-4">
                <Link href="/products">
                  <Button variant="secondary" size="lg" className="px-12 py-6 text-lg shadow-2xl hover:shadow-3xl transition-shadow bg-[#f5a623] hover:bg-[#d98e1a] text-white border-0 font-bold">
                    Shop Our Products
                  </Button>
                </Link>
              </div>
            </div>
          </SlideUp>
        </div>
      </section>
    </div>
  );
}