"use client";

// app/products/page.tsx - FIXED HYDRATION ERROR

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SlideUp } from "@/components/animations/SlideUp";
import { useCart } from "@/hooks/useCart";
import { products } from "@/lib/products";
import { ShoppingCart, Check, Sparkles, Star, Droplet, Award } from "lucide-react";

export default function ProductsPage() {
  const { addToCart, getItemQuantity } = useCart();
  const [isClient, setIsClient] = useState(false);

  // Fix hydration error by only checking cart on client
  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleAddToCart = (product: any) => {
    addToCart(product, 1);
  };

  const calculateDiscount = (mrp: number, price: number) => {
    return Math.round(((mrp - price) / mrp) * 100);
  };

  return (
    <div className="relative py-16 bg-[#fef9f0] min-h-screen overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient orbs with multiple layers */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-[#2d5f3f] opacity-[0.03] rounded-full blur-3xl" style={{ animation: 'float 10s ease-in-out infinite' }} />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-[#f5a623] opacity-[0.04] rounded-full blur-3xl" style={{ animation: 'float 12s ease-in-out infinite', animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-[#2d5f3f]/[0.02] to-[#f5a623]/[0.02] rounded-full blur-3xl" style={{ animation: 'pulse 8s ease-in-out infinite' }} />

        {/* Decorative droplets scattered */}
        <div className="absolute top-32 left-1/4 opacity-[0.04]" style={{ animation: 'float 7s ease-in-out infinite' }}>
          <Droplet className="w-16 h-20 text-[#2d5f3f]" fill="#2d5f3f" />
        </div>
        <div className="absolute bottom-40 right-1/3 opacity-[0.04]" style={{ animation: 'float 9s ease-in-out infinite', animationDelay: '0.5s' }}>
          <Droplet className="w-12 h-16 text-[#f5a623]" fill="#f5a623" />
        </div>
        <div className="absolute top-1/3 right-1/4 opacity-[0.03]" style={{ animation: 'float 11s ease-in-out infinite', animationDelay: '1.5s' }}>
          <Droplet className="w-10 h-14 text-[#2d5f3f]" fill="#2d5f3f" />
        </div>

        {/* Geometric circles */}
        <div className="absolute top-1/4 right-1/3 w-2 h-2 bg-[#f5a623] rounded-full opacity-20 animate-pulse" />
        <div className="absolute top-2/3 left-1/4 w-3 h-3 bg-[#2d5f3f] rounded-full opacity-15 animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-[#f5a623] rounded-full opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />

        {/* Subtle diagonal lines */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.02]">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#2d5f3f] to-transparent transform -rotate-12" />
          <div className="absolute top-2/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#f5a623] to-transparent transform rotate-12" />
        </div>

        {/* Refined grid pattern */}
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #2d5f3f 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <SlideUp>
            <div className="inline-flex items-center gap-2 bg-[#2d5f3f]/10 backdrop-blur-sm px-5 py-2.5 rounded-full mb-6 border border-[#2d5f3f]/20">
              <Sparkles className="w-4 h-4 text-[#2d5f3f]" />
              <span className="text-sm font-bold text-[#2d5f3f] uppercase tracking-wide">Premium Collection</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-[#2d5f3f] to-[#1a3626] bg-clip-text text-transparent">
              Our Products
            </h1>
            <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
              Choose from our range of premium quality, 100% pure and natural cooking oils
            </p>
          </SlideUp>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {products.map((product, index) => {
            // FIXED: Only check cart status on client side
            const inCart = isClient ? getItemQuantity(product.id) > 0 : false;
            const discount = product.mrp ? calculateDiscount(product.mrp, product.price) : 0;

            return (
              <SlideUp key={product.id} delay={index * 0.08}>
                <div className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl overflow-hidden transition-all duration-500 border-2 border-gray-100 hover:border-[#f5a623]/30 h-full flex flex-col">
                  {/* Decorative gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#f5a623]/0 via-transparent to-[#2d5f3f]/0 group-hover:from-[#f5a623]/5 group-hover:to-[#2d5f3f]/5 transition-all duration-500 pointer-events-none" />

                  {/* Corner decoration */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#f5a623]/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Product Image - ADJUSTED TO MOVE IMAGE DOWN */}
                  <div className="relative h-72 bg-gradient-to-br from-[#fef9f0] via-white to-[#fef9f0] pt-20 overflow-hidden">
                    {/* Animated background circle */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-br from-[#2d5f3f]/10 to-[#f5a623]/10 rounded-full blur-3xl" style={{ animation: 'pulse 3s ease-in-out infinite' }} />
                    </div>

                    {/* Added pt-8 to push image down */}
                    <div className="relative h-full group-hover:scale-110 transition-transform duration-700 p-6">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain drop-shadow-2xl"
                      />
                    </div>

                    {/* Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-start justify-between gap-2">
                      {discount > 0 && (
                        <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2.5 rounded-2xl text-sm font-bold shadow-xl flex items-center gap-1.5 backdrop-blur-sm" style={{ animation: 'scaleIn 0.6s ease-out forwards' }}>
                          <Star className="w-4 h-4 fill-white" />
                          <span>{discount}% OFF</span>
                        </div>
                      )}
                      {product.description && (
                        <div className="bg-gradient-to-br from-[#2d5f3f] to-[#234a32] text-white px-4 py-2.5 rounded-2xl text-xs font-bold shadow-lg backdrop-blur-sm border border-white/20">
                          <div className="flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{product.description}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 text-[#1a1a1a] group-hover:text-[#2d5f3f] transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-2">
                        {product.unit}
                      </p>

                      {/* Features - Optimized */}
                      <div className="mb-6 space-y-2">
                        <div className="flex items-center gap-2 text-xs text-gray-700">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#2d5f3f]" />
                          <span className="font-medium">100% Pure & Natural</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-700">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#f5a623]" />
                          <span className="font-medium">Cold-Pressed Method</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-700">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#2d5f3f]" />
                          <span className="font-medium">No Chemicals Added</span>
                        </div>
                      </div>

                      {/* Pricing Section - Enhanced with Savings */}
                      <div className="space-y-2">
                        <div className="flex items-baseline gap-3">
                          <span className="text-3xl font-black text-[#2d5f3f]">₹{product.price}</span>
                          {product.mrp && (
                            <span className="text-lg text-gray-400 line-through font-medium">₹{product.mrp}</span>
                          )}
                        </div>

                        <div className="space-y-1">
                          {product.mrp && discount > 0 && (
                            <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-red-50 to-orange-50 px-3 py-1.5 rounded-lg border border-red-200">
                              <Award className="w-3.5 h-3.5 text-red-600" />
                              <span className="text-xs text-red-700 font-bold">
                                Save ₹{product.mrp - product.price} ({discount}% OFF)
                              </span>
                            </div>
                          )}

                          <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-medium">
                            <span className="w-1 h-1 rounded-full bg-green-500" />
                            <span>Inclusive of all taxes</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* FIXED: Button rendering with proper disabled state */}
                    {inCart ? (
                      <div className="relative overflow-hidden rounded-2xl">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 opacity-10" />
                        <Button
                          variant="outline"
                          className="relative w-full flex items-center justify-center gap-2 py-3.5 text-sm font-bold border-2 border-green-500 text-green-600 bg-white rounded-2xl cursor-not-allowed overflow-hidden"
                          disabled={true}
                        >
                          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-green-500">
                            <Check className="w-3.5 h-3.5 text-white" />
                          </span>
                          <span>Added to Cart</span>
                        </Button>
                      </div>
                    ) : (
                      <div className="relative group/btn">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#2d5f3f] via-[#f5a623] to-[#2d5f3f] rounded-2xl opacity-0 group-hover/btn:opacity-100 blur transition duration-500" />
                        <Button
                          variant="primary"
                          className="relative w-full flex items-center justify-center gap-2 py-3.5 text-sm font-bold bg-gradient-to-r from-[#2d5f3f] to-[#1a3626] hover:from-[#1a3626] hover:to-[#2d5f3f] rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                          onClick={() => handleAddToCart(product)}
                          disabled={false}
                        >
                          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                          <ShoppingCart className="w-4 h-4 group-hover/btn:rotate-12 transition-transform duration-300" />
                          <span>Add to Cart</span>
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </SlideUp>
            );
          })}
        </div>

        {/* Info Section - Redesigned */}
        <SlideUp delay={0.2}>
          <div className="relative bg-white rounded-3xl shadow-xl p-10 md:p-12 overflow-hidden border border-gray-100">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#f5a623]/5 to-transparent rounded-full -translate-y-32 translate-x-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-[#2d5f3f]/5 to-transparent rounded-full translate-y-24 -translate-x-24" />

            <div className="relative z-10">
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 bg-[#f5a623]/10 px-4 py-2 rounded-full mb-4">
                  <Sparkles className="w-4 h-4 text-[#f5a623]" />
                  <span className="text-sm font-bold text-[#f5a623] uppercase tracking-wide">Quality Promise</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-[#1a1a1a] mb-3">
                  Why Our Oil is Special
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Experience the difference of traditional cold-pressed oils
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="group text-center p-6 rounded-2xl hover:bg-[#fef9f0] transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#2d5f3f] to-[#234a32] rounded-2xl mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                    <div className="text-4xl">🌾</div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-[#1a1a1a]">Traditional Method</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Cold-pressed using traditional techniques to preserve nutrients
                  </p>
                </div>

                <div className="group text-center p-6 rounded-2xl hover:bg-[#fef9f0] transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#f5a623] to-[#d98e1a] rounded-2xl mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                    <div className="text-4xl">✅</div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-[#1a1a1a]">Chemical Free</h3>
                  <p className="text-gray-600 leading-relaxed">
                    No additives, preservatives, or artificial ingredients
                  </p>
                </div>

                <div className="group text-center p-6 rounded-2xl hover:bg-[#fef9f0] transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#2d5f3f] to-[#1a3626] rounded-2xl mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                    <div className="text-4xl">🚚</div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-[#1a1a1a]">Fresh Delivery</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Freshly extracted and delivered to your doorstep
                  </p>
                </div>
              </div>

              {/* Additional trust elements */}
              <div className="mt-10 pt-8 border-t border-gray-200">
                <div className="flex flex-wrap justify-center items-center gap-8 text-center">
                  <div>
                    <div className="text-3xl font-black text-[#2d5f3f] mb-1">250+</div>
                    <div className="text-sm text-gray-600 font-medium">Happy Customers</div>
                  </div>
                  <div className="h-12 w-px bg-gray-300 hidden md:block" />
                  <div>
                    <div className="flex items-center justify-center gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-[#f5a623] fill-[#f5a623]" />
                      ))}
                    </div>
                    <div className="text-sm text-gray-600 font-medium">4.9/5 Rating</div>
                  </div>
                  <div className="h-12 w-px bg-gray-300 hidden md:block" />
                  <div>
                    <div className="text-3xl font-black text-[#2d5f3f] mb-1">100%</div>
                    <div className="text-sm text-gray-600 font-medium">Natural & Pure</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SlideUp>
      </div>
    </div>
  );
}