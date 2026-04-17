"use client";

// components/reviews/ReviewForm.tsx

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { StarRating } from "./StarRating";
import { ReviewFormData } from "@/types/review";
import { MessageSquarePlus } from "lucide-react";

interface ReviewFormProps {
  onSubmit: (formData: ReviewFormData) => void;
  onCancel?: () => void;
  productId?: number;
}

export const ReviewForm: React.FC<ReviewFormProps> = ({
  onSubmit,
  onCancel,
  productId,
}) => {
  const [formData, setFormData] = useState<ReviewFormData>({
    customer_name: "",
    email: "",
    rating: 0,
    comment: "",
    location: "",
    product_id: productId,
  });

  const [errors, setErrors] = useState({
    customer_name: "",
    email: "",
    rating: "",
    comment: "",
    location: "",
  });

  const validateForm = (): boolean => {
    const newErrors = {
      customer_name: "",
      email: "",
      rating: "",
      comment: "",
      location: "",
    };

    if (!formData.customer_name.trim()) {
      newErrors.customer_name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (formData.rating === 0) {
      newErrors.rating = "Please select a rating";
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error !== "");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit(formData);
      // Reset form
      setFormData({
        customer_name: "",
        email: "",
        rating: 0,
        comment: "",
        location: "",
        product_id: productId,
      });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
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

  const handleRatingChange = (rating: number) => {
    setFormData({
      ...formData,
      rating,
    });
    setErrors({
      ...errors,
      rating: "",
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
      <div className="flex items-center gap-3 mb-6">
        <MessageSquarePlus className="w-6 h-6 text-[#2d5f3f]" />
        <h2 className="text-2xl font-bold text-gray-800">Write a Review</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name — required */}
        <Input
          label="Your Name"
          type="text"
          name="customer_name"
          placeholder="Enter your full name"
          value={formData.customer_name}
          onChange={handleChange}
          error={errors.customer_name}
          required
        />

        {/* Email — required */}
        <Input
          label="Email Address"
          type="email"
          name="email"
          placeholder="your@email.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          required
        />

        {/* Location — optional */}
        <Input
          label="Location (optional)"
          type="text"
          name="location"
          placeholder="City, State"
          value={formData.location}
          onChange={handleChange}
          error={errors.location}
        />

        {/* Rating — required */}
        <div>
          <label className="block text-sm font-medium text-[#2d5f3f] mb-3">
            Your Rating <span className="text-red-500">*</span>
          </label>
          <StarRating
            rating={formData.rating}
            size="lg"
            interactive
            onRatingChange={handleRatingChange}
          />
          {errors.rating && (
            <p className="mt-1 text-sm text-red-500">{errors.rating}</p>
          )}
        </div>

        {/* Comment — optional */}
        <Textarea
          label="Your Review (optional)"
          name="comment"
          placeholder="Share your experience with our products..."
          value={formData.comment}
          onChange={handleChange}
          error={errors.comment}
          rows={5}
        />

        {/* Buttons */}
        <div className="flex gap-3">
          <Button type="submit" variant="primary" size="lg" className="flex-1">
            Submit Review
          </Button>
          {onCancel && (
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={onCancel}
            >
              Cancel
            </Button>
          )}
        </div>

        <p className="text-xs text-gray-500 text-center">
          Your review will help other customers make informed decisions
        </p>
      </form>
    </div>
  );
};