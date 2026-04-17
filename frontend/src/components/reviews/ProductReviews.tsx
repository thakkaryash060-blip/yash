"use client";

// components/reviews/ProductReviews.tsx

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ReviewCard } from "./ReviewCard";
import { ReviewForm } from "./ReviewForm";
import { RatingOverview } from "./RatingOverview";
import { useReviews } from "@/hooks/useReviews";
import { ReviewFormData } from "@/types/review";
import { MessageSquarePlus, CheckCircle } from "lucide-react";

interface ProductReviewsProps {
  productId: number;
  productName: string;
}

export const ProductReviews: React.FC<ProductReviewsProps> = ({
  productId,
  productName,
}) => {
  const {
    addReview,
    getReviewsByProduct,
    getAverageRating,
    getRatingDistribution,
    getTotalReviewCount,
  } = useReviews();

  const [showForm, setShowForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const productReviews = getReviewsByProduct(productId);
  const averageRating = getAverageRating(productId);
  const ratingDistribution = getRatingDistribution(productId);
  const totalReviews = getTotalReviewCount(productId);

  const handleSubmitReview = async (formData: ReviewFormData) => {
    const success = await addReview({ ...formData, product_id: productId });
    if (success) {
      setShowForm(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
    }
  };

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3 animate-slide-down">
            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
            <div>
              <p className="text-green-800 font-semibold">
                Thank you for your review!
              </p>
              <p className="text-green-700 text-sm">
                Your feedback has been submitted successfully.
              </p>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">
            Reviews for {productName}
          </h2>
          <p className="text-gray-600">
            See what customers are saying about this product
          </p>
        </div>

        {/* Write Review Button */}
        {!showForm && (
          <div className="mb-8 text-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => setShowForm(true)}
              className="flex items-center justify-center gap-2"
            >
              <MessageSquarePlus className="w-5 h-5" />
              Write a Review
            </Button>
          </div>
        )}

        {/* Review Form */}
        {showForm && (
          <div className="mb-12">
            <ReviewForm
              onSubmit={handleSubmitReview}
              onCancel={() => setShowForm(false)}
              productId={productId}
            />
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Rating Overview */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <RatingOverview
                averageRating={averageRating}
                totalReviews={totalReviews}
                ratingDistribution={ratingDistribution}
              />
            </div>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {productReviews.length > 0 ? (
                productReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))
              ) : (
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-12 text-center">
                  <MessageSquarePlus className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">
                    No Reviews Yet
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Be the first to review this product!
                  </p>
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => setShowForm(true)}
                    className="flex items-center justify-center gap-2 mx-auto"
                  >
                    <MessageSquarePlus className="w-5 h-5" />
                    Write First Review
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};