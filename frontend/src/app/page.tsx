  // app/page.tsx (Home)

  import React from "react";
  import Link from "next/link";
  import Image from "next/image";
  import { Button } from "@/components/ui/Button";
  import { FadeIn } from "@/components/animations/FadeIn";
  import { SlideUp } from "@/components/animations/SlideUp";
  import { ShoppingBag, Heart, Leaf, Award, Sparkles, CheckCircle, ArrowRight, Star, Droplet } from "lucide-react";

  export default function HomePage() {
    console.log("NEW VERSION");
    const features = [
      {
        icon: <Leaf className="w-8 h-8" />,
        title: "100% Natural",
        description: "Pure and chemical-free oils extracted traditionally",
      },
      {
        icon: <Heart className="w-8 h-8" />,
        title: "Heart Healthy",
        description: "Rich in nutrients and healthy fats",
      },
      {
        icon: <Award className="w-8 h-8" />,
        title: "Premium Quality",
        description: "Best quality oils at affordable prices",
      },
      {
        icon: <ShoppingBag className="w-8 h-8" />,
        title: "Easy Ordering",
        description: "Order directly via WhatsApp",
      },
    ];

    const benefits = [
      "Cold-pressed traditional method",
      "No chemicals or preservatives",
      "Fresh on demand",
      "Direct from source to you",
    ];

    return (
      <div>
        {/* Hero Section - With Background Image */}
        <section className="relative text-white py-16 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/bg.png"
              alt="Background"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <FadeIn>
                <div className="space-y-6">
                  {/* Premium Badge */}
                  <div className="inline-flex items-center gap-2 bg-[#f5a623] px-5 py-2.5 rounded-full shadow-lg animate-slide-down">
                    <Sparkles className="w-4 h-4 text-white animate-pulse" />
                    <span className="text-sm font-bold text-white uppercase tracking-wide">Premium Natural Oil</span>
                  </div>

                  {/* Main Headline */}
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                    <span className="block text-white animate-slide-right">Pure & Natural</span>
                    <span className="block text-[#f5a623] mt-2 animate-slide-left delay-100">Cooking Oil</span>
                  </h1>

                  {/* Subheading */}
                  <p className="text-lg md:text-xl text-white leading-relaxed max-w-xl animate-fade-in delay-200">
                    Traditional Cold Pressed oil Order directly via WhatsApp and get fresh oil delivered to your doorstep.
                  </p>

                  {/* Benefits Grid */}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    {benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start gap-2.5 animate-slide-up" style={{ animationDelay: `${300 + index * 100}ms` }}>
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#f5a623] flex items-center justify-center mt-0.5 animate-pulse" style={{ animationDelay: `${300 + index * 100}ms` }}>
                          <CheckCircle className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm text-white font-medium leading-tight">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-wrap gap-4 pt-4 animate-slide-up delay-500">
                    <Link href="/products">
                      <Button 
                        variant="secondary"
                        size="lg" 
                        className="group px-8 py-4 text-base font-bold bg-[#f5a623] hover:bg-[#d98e1a] text-white shadow-2xl hover:shadow-[#f5a623]/50 transition-all duration-300 border-0 flex items-center hover-scale"
                      >
                        <ShoppingBag className="w-5 h-5 mr-2" />
                        <span>Shop Now</span>
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                    
                    <Link href="/contact">
                      <Button 
                        variant="outline" 
                        size="lg" 
                        className="px-8 py-4 text-base font-bold border-2 border-white text-white hover:bg-white hover:!text-[#2d5f3f] transition-all duration-300 hover-scale"
                      >
                        Contact Us
                      </Button>
                    </Link>
                  </div>

                  {/* Trust Badge */}
                  <div className="flex items-center gap-4 pt-4 animate-fade-in delay-500">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-[#f5a623] fill-[#f5a623] animate-scale-in" style={{ animationDelay: `${600 + i * 50}ms` }} />
                      ))}
                    </div>
                    <div className="h-8 w-px bg-white/30" />
                    <div>
                      <p className="text-sm font-bold text-white">250+ Happy Customers</p>
                      <p className="text-xs text-gray-300">Rated 4.9/5</p>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Right Content - Product Image */}
              <FadeIn delay={0.2}>
                <div className="relative">
                  {/* Decorative rings background */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="absolute w-[500px] h-[500px] border-2 border-white/10 rounded-full animate-pulse"></div>
                    <div className="absolute w-[420px] h-[420px] border-2 border-[#f5a623]/20 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                    <div className="absolute w-[340px] h-[340px] border border-white/5 rounded-full animate-pulse" style={{animationDelay: '0.3s'}}></div>
                  </div>
                  
                  {/* Product Image */}
                  <div className="relative w-full h-[450px] flex items-center justify-center">
                    <div className="relative w-full h-full" >
                      <Image
                        src="/images/777.png"
                        alt="SlimVitaOil Premium Products"
                        fill
                        className="object-contain drop-shadow-2xl"
                        priority
                      />
                    </div>
                  </div>

                  {/* Floating feature badges - 4 BADGES - Visible on ALL devices */}
                  {/* Top Left Badge */}
                  <div className="absolute top-8 sm:top-16 left-0 sm:-left-8 bg-white rounded-2xl shadow-2xl p-3 sm:p-4 border border-gray-100 max-w-[140px] sm:max-w-[170px] animate-float z-10">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-[#2d5f3f] to-[#234a32] flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-5 h-5 sm:w-7 sm:h-7 text-[#f5a623]" />
                      </div>
                      <div>
                        <p className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wide">100%</p>
                        <p className="text-sm sm:text-base font-bold text-[#2d5f3f]">Natural</p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Left Badge */}
                  <div className="absolute bottom-8 sm:bottom-16 left-0 sm:-left-8 bg-white rounded-2xl shadow-2xl p-3 sm:p-4 border border-gray-100 max-w-[140px] sm:max-w-[170px] animate-float-delay z-10">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-[#2d5f3f] to-[#1a3626] flex items-center justify-center flex-shrink-0">
                        <Heart className="w-5 h-5 sm:w-7 sm:h-7 text-[#f5a623]" />
                      </div>
                      <div>
                        <p className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wide">Heart</p>
                        <p className="text-sm sm:text-base font-bold text-[#2d5f3f]">Healthy</p>
                      </div>
                    </div>
                  </div>

                  {/* Top Right Badge */}
                  <div className="absolute top-8 sm:top-16 right-0 sm:-right-8 bg-white rounded-2xl shadow-2xl p-3 sm:p-4 border border-gray-100 max-w-[140px] sm:max-w-[170px] animate-float z-10" style={{animationDelay: '0.4s'}}>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-[#f5a623] to-[#d98e1a] flex items-center justify-center flex-shrink-0">
                        <Award className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                      </div>
                      <div>
                        <p className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wide">Premium</p>
                        <p className="text-sm sm:text-base font-bold text-[#2d5f3f]">Quality</p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Right Badge */}
                  <div className="absolute bottom-8 sm:bottom-16 right-0 sm:-right-8 bg-white rounded-2xl shadow-2xl p-3 sm:p-4 border border-gray-100 max-w-[140px] sm:max-w-[170px] animate-float-delay z-10" style={{animationDelay: '0.6s'}}>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-[#2d5f3f] to-[#234a32] flex items-center justify-center flex-shrink-0">
                        <Droplet className="w-5 h-5 sm:w-7 sm:h-7 text-[#f5a623]" />
                      </div>
                      <div>
                        <p className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wide">Cold</p>
                        <p className="text-sm sm:text-base font-bold text-[#2d5f3f]">Pressed</p>
                      </div>
                    </div>
                  </div>

                  {/* Circular decorative elements */}
                  <div className="absolute -top-4 right-1/4 w-8 h-8 rounded-full bg-[#f5a623]/30 backdrop-blur-sm animate-bounce"></div>
                  <div className="absolute bottom-1/4 -right-4 w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm animate-pulse"></div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gradient-to-b from-white to-[#fef9f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SlideUp>
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1a1a1a]">
                  Why Choose SlimVitaOil?
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                  We bring you the finest quality oils extracted using traditional methods to preserve natural goodness.
                </p>
              </div>
            </SlideUp>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <SlideUp key={index} delay={index * 0.1}>
                  <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center border border-gray-100">
                    <div className="relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#2d5f3f] to-[#234a32] text-white rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      {feature.icon}
                      <div className="absolute -inset-1 bg-[#2d5f3f] rounded-2xl opacity-20 blur group-hover:opacity-30 transition-opacity" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-[#1a1a1a] group-hover:text-[#2d5f3f] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </SlideUp>
              ))}
            </div>
          </div>
        </section>

        {/* Products Preview */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SlideUp>
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-[#f5a623]/10 px-4 py-2 rounded-full mb-4">
                  <ShoppingBag className="w-4 h-4 text-[#f5a623]" />
                  <span className="text-sm font-semibold text-[#f5a623] uppercase tracking-wide">Our Products</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1a1a1a]">
                  Our Premium Product
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                  Pure and natural groundnut oil in multiple sizes
                </p>
              </div>
            </SlideUp>

            {/* Product Showcase - Single Product with Sizes */}
            <div className="max-w-4xl mx-auto mb-12">
              <SlideUp delay={0.1}>
                <div className="group relative bg-gradient-to-br from-[#fef9f0] to-white p-10 md:p-12 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
                  {/* Decorative elements */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#f5a623]/10 to-transparent rounded-3xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[#2d5f3f]/10 to-transparent rounded-3xl" />
                  
                  <div className="relative grid md:grid-cols-2 gap-10 items-center">
                    {/* Product Image */}
                    <div className="relative h-80 group-hover:scale-105 transition-transform duration-500">
                      <Image
                        src="/images/888.png"
                        alt="Groundnut Oil"
                        fill
                        className="object-contain drop-shadow-2xl"
                      />
                    </div>
                    
                    {/* Product Info */}
                    <div>
                      <div className="inline-flex items-center gap-2 bg-[#2d5f3f]/10 px-4 py-2 rounded-full mb-4">
                        <Sparkles className="w-4 h-4 text-[#2d5f3f]" />
                        <span className="text-sm font-bold text-[#2d5f3f] uppercase tracking-wide">Premium Quality</span>
                      </div>
                      
                      <h3 className="text-4xl md:text-5xl font-black mb-4 text-[#1a1a1a]">
                        Groundnut Oil
                      </h3>
                      
                      <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                        100% pure cold-pressed groundnut oil extracted using traditional methods. Perfect for all Indian cooking with rich flavor and nutrition.
                      </p>
                      
                      {/* Available Sizes */}
                      <div className="mb-6">
                        <p className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3">Available Sizes</p>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-gray-200">
                            <div className="w-2 h-2 rounded-full bg-[#f5a623]" />
                            <span className="text-sm font-semibold text-gray-700">1 Litre</span>
                          </div>
                          <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-gray-200">
                            <div className="w-2 h-2 rounded-full bg-[#f5a623]" />
                            <span className="text-sm font-semibold text-gray-700">5 Litre</span>
                          </div>
                          <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-gray-200">
                            <div className="w-2 h-2 rounded-full bg-[#f5a623]" />
                            <span className="text-sm font-semibold text-gray-700">15 Litre</span>
                          </div>
                          <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-gray-200">
                            <div className="w-2 h-2 rounded-full bg-[#f5a623]" />
                            <span className="text-sm font-semibold text-gray-700">15 Kg</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-baseline gap-2 mb-6">
                        <span className="text-sm text-gray-500 font-medium">Starting from</span>
                        <span className="text-4xl font-black bg-gradient-to-r from-[#2d5f3f] to-[#1a3626] bg-clip-text text-transparent">₹270</span>
                      </div>
                      
                      <Link href="/products">
                        <Button variant="primary" className="w-full py-4 text-lg font-bold shadow-lg hover:shadow-xl transition-shadow">
                          View All Sizes
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </SlideUp>
            </div>

            <div className="text-center">
              <Link href="/products">
                <Button variant="secondary" size="lg" className="px-12 py-6 text-lg shadow-lg hover:shadow-xl transition-shadow">
                  View All Sizes & Pricing
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-20 bg-gradient-to-r from-[#2d5f3f] to-[#234a32] text-white overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-[#f5a623] rounded-full blur-3xl" />
            <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-[#f5a623] rounded-full blur-3xl" />
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <SlideUp>
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                  <Sparkles className="w-4 h-4 text-[#f5a623]" />
                  <span className="text-sm font-medium">Get Started Today</span>
                </div>

                <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                  Ready to Switch to Pure & Natural Oil?
                </h2>
                
                <p className="text-xl text-gray-100 leading-relaxed max-w-2xl mx-auto">
                  Order now via WhatsApp and get fresh oil delivered to your home
                </p>
                
                <div className="pt-4">
                  <Link href="/products">
                    <Button variant="secondary" size="lg" className="px-12 py-6 text-lg shadow-2xl hover:shadow-3xl transition-shadow bg-[#f5a623] hover:bg-[#d98e1a] text-white border-0">
                      Start Shopping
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