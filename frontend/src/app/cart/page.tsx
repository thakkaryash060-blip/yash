"use client";

// app/cart/page.tsx - FINAL FIX FOR HYDRATION

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { useCart } from "@/hooks/useCart";
import { ShoppingBag, ArrowLeft, Sparkles, ShoppingCart, Package, Droplet } from "lucide-react";

export default function CartPage() {
  const router = useRouter();
  const { cartItems, total, itemCount, updateQuantity, removeFromCart } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    router.push("/order");
  };

  // Server-side: render nothing or minimal loading
  // Client-side: render based on cart state
  // Use suppressHydrationWarning to prevent mismatch errors
  
  return (
    <div className="relative min-h-screen bg-[#fef9f0] overflow-hidden" suppressHydrationWarning>
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-20 right-10 w-96 h-96 bg-[#2d5f3f] opacity-[0.03] rounded-full blur-3xl" 
          style={{animation: 'float 10s ease-in-out infinite'}} 
        />
        <div 
          className="absolute bottom-20 left-10 w-80 h-80 bg-[#f5a623] opacity-[0.04] rounded-full blur-3xl" 
          style={{animation: 'float 12s ease-in-out infinite', animationDelay: '1s'}} 
        />
        {mounted && cartItems.length > 0 && (
          <div 
            className="absolute inset-0 opacity-[0.015]" 
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, #2d5f3f 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }} 
          />
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" suppressHydrationWarning>
        {/* Loading state - only show before mount */}
        {!mounted && (
          <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
              <ShoppingCart className="w-16 h-16 text-gray-300 animate-pulse mx-auto mb-4" />
              <p className="text-xl text-gray-600">Loading cart...</p>
            </div>
          </div>
        )}

        {/* Empty cart state */}
        {mounted && cartItems.length === 0 && (
          <div className="max-w-3xl mx-auto text-center py-16 md:py-24">
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 bg-gradient-to-br from-[#2d5f3f]/10 to-[#f5a623]/10 rounded-full blur-2xl" />
              <div className="relative w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-xl border-2 border-gray-100 mx-auto">
                <ShoppingBag className="w-16 h-16 text-gray-300" />
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-black mb-6 text-[#1a1a1a]">
              Your Cart is Empty
            </h1>
            
            <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto">
              Start adding some premium groundnut oil to your cart
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
              <Link href="/products">
                <button className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#2d5f3f] to-[#1a3626] hover:from-[#1a3626] hover:to-[#2d5f3f] text-white font-bold py-4 px-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden">
                  <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  <ShoppingCart className="w-5 h-5 relative z-10" />
                  <span className="relative z-10">Browse Products</span>
                </button>
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="w-14 h-14 bg-gradient-to-br from-[#2d5f3f] to-[#234a32] rounded-xl flex items-center justify-center mx-auto mb-6">
                  <Package className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-3 text-[#1a1a1a]">Free Delivery</h3>
                <p className="text-sm text-gray-600 leading-relaxed">On orders above ₹500</p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="w-14 h-14 bg-gradient-to-br from-[#f5a623] to-[#d98e1a] rounded-xl flex items-center justify-center mx-auto mb-6">
                  <Droplet className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-3 text-[#1a1a1a]">100% Pure</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Natural & Chemical-free</p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 sm:col-span-2 md:col-span-1">
                <div className="w-14 h-14 bg-gradient-to-br from-[#2d5f3f] to-[#1a3626] rounded-xl flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-3 text-[#1a1a1a]">Premium Quality</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Cold-pressed traditional</p>
              </div>
            </div>
          </div>
        )}

        {/* Cart with items */}
        {mounted && cartItems.length > 0 && (
          <div className="py-8">
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2d5f3f] to-[#234a32] rounded-xl flex items-center justify-center shadow-lg">
                    <ShoppingCart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl md:text-3xl font-black text-[#1a1a1a]">Shopping Cart</h1>
                    <p className="text-sm text-gray-600 font-medium">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
                  </div>
                </div>
                
                <Link href="/products">
                  <button className="group flex items-center gap-2 text-[#2d5f3f] font-bold hover:gap-3 transition-all duration-300">
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="hidden sm:inline">Continue Shopping</span>
                  </button>
                </Link>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                  <div className="bg-gradient-to-r from-[#2d5f3f]/5 to-[#f5a623]/5 px-6 py-4 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-[#1a1a1a]">Your Items</h2>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {cartItems.map((item) => (
                      <CartItem
                        key={`cart-item-${item.product.id}`}
                        item={item}
                        onUpdateQuantity={updateQuantity}
                        onRemove={removeFromCart}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                <CartSummary
                  subtotal={total}
                  itemCount={itemCount}
                  onCheckout={handleCheckout}
                />

                {/* Trust Badges */}
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                  <h3 className="font-bold text-xs text-gray-500 uppercase tracking-wide mb-4">Why Choose Us</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Package className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-[#1a1a1a]">Free Delivery</p>
                        <p className="text-xs text-gray-600">Orders ₹500+</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Droplet className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-[#1a1a1a]">100% Pure</p>
                        <p className="text-xs text-gray-600">No chemicals</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-5 h-5 text-amber-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-[#1a1a1a]">Premium Quality</p>
                        <p className="text-xs text-gray-600">Cold-pressed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}