// hooks/useReviews.ts
// Updated to use MongoDB via internal Next.js API route

import { useState, useEffect, useCallback } from "react";
import { Review, ReviewFormData } from "@/types/review";

export function useReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // ─── Load all reviews on mount ──────────────────────────────────────────────
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const res = await fetch("/api/reviews", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const json = await res.json();

        if (!json.success) {
          throw new Error(json.error || "Failed to load reviews");
        }

        setReviews(json.data);
      } catch (err) {
        console.error("Error fetching reviews:", err);
        setError("Failed to load reviews. Please refresh.");
        setReviews([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchReviews();
  }, []);

  // ─── Add a new review ───────────────────────────────────────────────────────
  const addReview = useCallback(
    async (formData: ReviewFormData): Promise<boolean> => {
      setSubmitError(null);
      try {
        const res = await fetch("/api/reviews", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        const json = await res.json();

        if (!res.ok || !json.success) {
          console.error("Error adding review:", json.error);
          setSubmitError("Failed to submit your review. Please try again.");
          return false;
        }

        // Prepend new review to top of list
        setReviews((prev) => [json.data, ...prev]);
        return true;
      } catch (err) {
        console.error("Error adding review:", err);
        setSubmitError("An unexpected error occurred. Please try again.");
        return false;
      }
    },
    []
  );

  // ─── Delete a review (admin use) ────────────────────────────────────────────
  const deleteReview = useCallback(async (reviewId: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/reviews?id=${reviewId}`, {
        method: "DELETE",
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        console.error("Error deleting review:", json.error);
        return false;
      }

      setReviews((prev) => prev.filter((r) => r.id !== reviewId));
      return true;
    } catch (err) {
      console.error("Error deleting review:", err);
      return false;
    }
  }, []);

  // ─── Helpers ────────────────────────────────────────────────────────────────
  const getReviewsByProduct = useCallback(
    (productId: number): Review[] => {
      return reviews.filter((r) => r.product_id === productId);
    },
    [reviews]
  );

  const getAllReviews = useCallback((): Review[] => {
    return reviews;
  }, [reviews]);

  const getAverageRating = useCallback(
    (productId?: number): number => {
      const relevant = productId ? getReviewsByProduct(productId) : reviews;
      if (relevant.length === 0) return 0;
      const total = relevant.reduce((sum, r) => sum + r.rating, 0);
      return total / relevant.length;
    },
    [reviews, getReviewsByProduct]
  );

  const getRatingDistribution = useCallback(
    (productId?: number): { [key: number]: number } => {
      const relevant = productId ? getReviewsByProduct(productId) : reviews;
      const dist: { [key: number]: number } = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
      relevant.forEach((r) => {
        dist[r.rating] = (dist[r.rating] || 0) + 1;
      });
      return dist;
    },
    [reviews, getReviewsByProduct]
  );

  const getTotalReviewCount = useCallback(
    (productId?: number): number => {
      return productId ? getReviewsByProduct(productId).length : reviews.length;
    },
    [reviews, getReviewsByProduct]
  );

  return {
    reviews,
    isLoading,
    error,
    submitError,
    addReview,
    deleteReview,
    getReviewsByProduct,
    getAllReviews,
    getAverageRating,
    getRatingDistribution,
    getTotalReviewCount,
  };
}