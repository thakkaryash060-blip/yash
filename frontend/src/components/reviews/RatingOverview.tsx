"use client";

// components/reviews/RatingOverview.tsx

import React from "react";
import { StarRating } from "./StarRating";
import { Star } from "lucide-react";

interface RatingOverviewProps {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: { [key: number]: number };
}

export const RatingOverview: React.FC<RatingOverviewProps> = ({
  averageRating,
  totalReviews,
  ratingDistribution,
}) => {
  const getPercentage = (count: number): number => {
    if (totalReviews === 0) return 0;
    return (count / totalReviews) * 100;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Customer Reviews</h2>

      {/* Average Rating */}
      <div className="text-center mb-8 pb-8 border-b border-gray-200">
        <div className="text-5xl font-bold text-[#2d5f3f] mb-2">
          {totalReviews > 0 ? averageRating.toFixed(1) : "0.0"}
        </div>
        <StarRating rating={averageRating} size="lg" />
        <p className="text-gray-600 mt-3">
          Based on {totalReviews} {totalReviews === 1 ? "review" : "reviews"}
        </p>
      </div>

      {/* Rating Distribution */}
      {totalReviews > 0 ? (
        <div className="space-y-3">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count = ratingDistribution[rating] || 0;
            const percentage = getPercentage(count);

            return (
              <div key={rating} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-12">
                  <span className="text-sm font-medium text-gray-700">{rating}</span>
                  <Star className="w-4 h-4 text-[#f5a623] fill-[#f5a623]" />
                </div>
                <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#f5a623] transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 w-12 text-right">
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-500">No reviews yet</p>
          <p className="text-sm text-gray-400 mt-2">Be the first to review!</p>
        </div>
      )}
    </div>
  );
};