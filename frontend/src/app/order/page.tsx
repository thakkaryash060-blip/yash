"use client";

// app/order/page.tsx

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { useCart } from "@/hooks/useCart";
import { generateWhatsAppMessage, openWhatsApp } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";

export default function OrderPage() {
  const router = useRouter();
  const { cartItems, total, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    address: "",
  });

  // Handle redirect when cart is empty
  useEffect(() => {
    if (cartItems.length === 0) {
      router.push("/cart");
    }
  }, [cartItems.length, router]);

  const validateForm = () => {
    const newErrors = {
      name: "",
      phone: "",
      address: "",
    };

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    setErrors(newErrors);
    return !newErrors.name && !newErrors.phone && !newErrors.address;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (cartItems.length === 0) {
      router.push("/products");
      return;
    }

    const message = generateWhatsAppMessage({
      items: cartItems,
      total,
      customerName: formData.name,
      customerPhone: formData.phone,
      customerAddress: formData.address,
    });

    openWhatsApp(message);

    // Clear cart and redirect
    setTimeout(() => {
      clearCart();
      router.push("/");
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error when user starts typing
    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  // Show loading state while redirecting
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#fef9f0] flex items-center justify-center">
        <p className="text-gray-600">Redirecting to cart...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fef9f0] py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold mb-6 text-center">Complete Your Order</h1>
          <p className="text-gray-600 text-center mb-8">
            Fill in your details to send order via WhatsApp
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Full Name"
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
              required
            />

            <Input
              label="Phone Number"
              type="tel"
              name="phone"
              placeholder="Enter 10-digit phone number"
              value={formData.phone}
              onChange={handleChange}
              error={errors.phone}
              maxLength={10}
              required
            />

            <Textarea
              label="Delivery Address"
              name="address"
              placeholder="Enter your complete address"
              value={formData.address}
              onChange={handleChange}
              error={errors.address}
              rows={4}
              required
            />

            {/* Order Summary */}
            <div className="bg-[#fef9f0] rounded-lg p-6">
              <h3 className="font-semibold mb-4">Order Summary</h3>
              <div className="space-y-2">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span>
                      {item.product.name} ({item.product.unit}) x {item.quantity}
                    </span>
                    <span className="font-semibold">
                      ₹{item.product.price * item.quantity}
                    </span>
                  </div>
                ))}
                <div className="border-t pt-2 mt-2 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-[#2d5f3f]">₹{total}</span>
                </div>
              </div>
            </div>

            <Button
              type="submit"
              variant="whatsapp"
              size="lg"
              className="w-full flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Send Order via WhatsApp
            </Button>

            <p className="text-xs text-gray-500 text-center">
              By placing this order, you agree to receive order confirmation and details via WhatsApp
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}