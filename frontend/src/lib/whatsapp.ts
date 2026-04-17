// lib/whatsapp.ts

import { CartItem } from "@/types/cart";

interface OrderDetails {
  items: CartItem[];
  total: number;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
}

export const generateWhatsAppMessage = (orderDetails: OrderDetails): string => {
  const { items, total, customerName, customerPhone, customerAddress } = orderDetails;

  let message = `*New Order from SlimVitaOil Website*\n\n`;
  message += `*Customer Details:*\n`;
  message += `Name: ${customerName}\n`;
  message += `Phone: ${customerPhone}\n`;
  message += `Address: ${customerAddress}\n\n`;
  message += `*Order Details:*\n`;

  items.forEach((item, index) => {
    message += `${index + 1}. ${item.product.name} (${item.product.unit}) - ₹${item.product.price} x ${item.quantity} = ₹${item.product.price * item.quantity}\n`;
  });

  message += `\n*Total Amount: ₹${total}*\n\n`;
  message += `Please confirm the order and payment details.`;

  return encodeURIComponent(message);
};

export const openWhatsApp = (message: string, phoneNumber: string = "917863858204") => {
  // Check if we're in the browser before accessing window
  if (typeof window === 'undefined') {
    console.warn('openWhatsApp called on server side');
    return;
  }
  
  const url = `https://wa.me/${phoneNumber}?text=${message}`;
  window.open(url, "_blank");
};