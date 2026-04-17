"use client";

// components/cart/CartItem.tsx - FULLY FIXED VERSION

import React, { memo } from "react";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem as CartItemType } from "@/types/cart";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

export const CartItem: React.FC<CartItemProps> = memo(({
  item,
  onUpdateQuantity,
  onRemove,
}) => {
  const { product, quantity } = item;
  const subtotal = product.price * quantity;

  // Simple inline handlers - no need to memoize since component is memo'd
  const handleDecrease = () => {
    onUpdateQuantity(product.id, quantity - 1);
  };

  const handleIncrease = () => {
    onUpdateQuantity(product.id, quantity + 1);
  };

  const handleRemove = () => {
    onRemove(product.id);
  };

  return (
    <div className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
      {/* Product Image - FIXED FOR LAYOUT SHIFT */}
      <div className="relative w-20 h-20 shrink-0 rounded-md overflow-hidden bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="80px"
          className="object-contain p-2"
          loading="lazy"
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjZjNmNGY2Ii8+PC9zdmc+"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-800 truncate">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.unit}</p>
        <p className="text-[#2d5f3f] font-bold mt-1">₹{product.price}</p>
      </div>

      {/* Quantity Controls - FIXED */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={handleDecrease}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200 active:scale-95"
          aria-label="Decrease quantity"
          type="button"
        >
          <Minus className="w-4 h-4 text-gray-600" />
        </button>
        <span className="w-8 text-center font-semibold text-gray-800" aria-live="polite">
          {quantity}
        </span>
        <button
          onClick={handleIncrease}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-[#2d5f3f] hover:bg-[#234a32] text-white transition-colors duration-200 active:scale-95"
          aria-label="Increase quantity"
          type="button"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Subtotal & Remove */}
      <div className="flex flex-col items-end gap-2 shrink-0">
        <p className="font-bold text-gray-800 whitespace-nowrap">₹{subtotal}</p>
        <button
          onClick={handleRemove}
          className="text-red-500 hover:text-red-600 hover:bg-red-50 p-1.5 rounded transition-all duration-200 active:scale-95"
          aria-label={`Remove ${product.name}`}
          type="button"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
});

// Set display name for debugging
CartItem.displayName = 'CartItem';

