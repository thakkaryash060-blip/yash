"use client";

// components/cart/CartSummary.tsx - FIXED VERSION

import React from "react";
import { Button } from "@/components/ui/Button";
import { ShoppingBag } from "lucide-react";

interface CartSummaryProps {
subtotal: number;
itemCount: number;
onCheckout: () => void;
}

export const CartSummary: React.FC<CartSummaryProps> = ({
subtotal,
itemCount,
onCheckout,
}) => {
const deliveryCharge = subtotal > 500 ? 0 : 50;
const total = subtotal + deliveryCharge;

return (
<div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 sticky top-20">
<h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>

<div className="space-y-3 mb-6">
<div className="flex justify-between text-gray-600">
<span>Items ({itemCount})</span>
<span>₹{subtotal.toFixed(2)}</span>
</div>
<div className="flex justify-between text-gray-600">
<span>Delivery Charges</span>
<span className={deliveryCharge === 0 ? "text-green-600 font-semibold" : ""}>
{deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
</span>
</div>
{subtotal < 500 && (
<p className="text-xs text-gray-500">
Add ₹{(500 - subtotal).toFixed(2)} more for free delivery!
</p>
)}
<div className="border-t pt-3 flex justify-between text-lg font-bold text-gray-800">
<span>Total</span>
<span className="text-[#2d5f3f]">₹{total.toFixed(2)}</span>
</div>
</div>

<Button
variant="whatsapp"
size="lg"
className="w-full flex items-center justify-center gap-2"
onClick={onCheckout}
>
<ShoppingBag className="w-5 h-5" />
Proceed to Checkout
</Button>

<div className="mt-4 p-3 bg-[#fef9f0] rounded-lg">
<p className="text-xs text-gray-600 text-center">
🔒 Your order will be confirmed via WhatsApp
</p>
</div>
</div>
);
};
