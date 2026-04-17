"use client";

// app/reviews/page.tsx

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { RatingOverview } from "@/components/reviews/RatingOverview";
import { SlideUp } from "@/components/animations/SlideUp";
import { useReviews } from "@/hooks/useReviews";
import { ReviewFormData } from "@/types/review";
import { MessageSquarePlus, CheckCircle, Star, Users, ThumbsUp, Award, Sparkles, ChevronDown } from "lucide-react";

export default function ReviewsPage() {
  const {
    reviews,
    isLoading,
    addReview,
    getAllReviews,
    getAverageRating,
    getRatingDistribution,
    getTotalReviewCount,
  } = useReviews();

  const [showForm, setShowForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [displayCount, setDisplayCount] = useState(6); // Show 6 reviews initially

  const allReviews = getAllReviews();
  const averageRating = getAverageRating();
  const ratingDistribution = getRatingDistribution();
  const totalReviews = getTotalReviewCount();

  // Get only the reviews to display based on current count
  const displayedReviews = allReviews.slice(0, displayCount);
  const hasMoreReviews = displayCount < allReviews.length;

  const handleLoadMore = () => {
    setDisplayCount(prev => prev + 6); // Load 6 more reviews
  };

  const handleSubmitReview = async (formData: ReviewFormData) => {
    const success = await addReview(formData);
    if (success) {
      setShowForm(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#fef9f0] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2d5f3f] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading reviews...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#fef9f0] py-16 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-[#2d5f3f] opacity-[0.03] rounded-full blur-3xl" style={{animation: 'float 10s ease-in-out infinite'}} />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-[#f5a623] opacity-[0.04] rounded-full blur-3xl" style={{animation: 'float 12s ease-in-out infinite', animationDelay: '1s'}} />
        
        <div className="absolute top-40 left-1/4 opacity-[0.05]" style={{animation: 'float 8s ease-in-out infinite'}}>
          <Star className="w-16 h-20 text-[#f5a623]" fill="#f5a623" />
        </div>
        <div className="absolute bottom-32 right-1/3 opacity-[0.04]" style={{animation: 'float 9s ease-in-out infinite', animationDelay: '0.5s'}}>
          <Star className="w-12 h-16 text-[#2d5f3f]" fill="#2d5f3f" />
        </div>

        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #2d5f3f 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Success Message */}
        {showSuccess && (
          <SlideUp>
            <div className="mb-8 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-5 flex items-start gap-4 shadow-lg">
              <div className="flex-shrink-0 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-green-900 font-bold text-lg mb-1">
                  Thank you for your review!
                </p>
                <p className="text-green-700">
                  Your feedback has been submitted successfully and will be visible to other customers.
                </p>
              </div>
            </div>
          </SlideUp>
        )}

        {/* Header */}
        <SlideUp>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-white px-5 py-2.5 rounded-full mb-6 shadow-lg border-2 border-[#f5a623]/20">
              <Star className="w-4 h-4 text-[#f5a623] fill-[#f5a623]" />
              <span className="text-sm font-bold text-[#2d5f3f] uppercase tracking-wide">Customer Testimonials</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-6 text-[#1a1a1a]">
              What Our Customers
              <span className="block text-[#2d5f3f] mt-2">Are Saying</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Real experiences from real customers who trust SlimVitaOil
            </p>
          </div>
        </SlideUp>

        {/* Stats Cards */}
        <SlideUp delay={0.1}>
          <div className="grid md:grid-cols-4 gap-4 mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-[#f5a623] to-[#d98e1a] rounded-xl flex items-center justify-center">
                  <Star className="w-5 h-5 text-white" fill="white" />
                </div>
                <div>
                  <div className="text-2xl font-black text-[#2d5f3f]">{averageRating.toFixed(1)}</div>
                  <div className="text-xs text-gray-600 font-semibold">Average Rating</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-[#2d5f3f] to-[#234a32] rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-black text-[#2d5f3f]">{totalReviews}</div>
                  <div className="text-xs text-gray-600 font-semibold">Total Reviews</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                  <ThumbsUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-black text-[#2d5f3f]">98%</div>
                  <div className="text-xs text-gray-600 font-semibold">Satisfaction</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-[#f5a623] to-[#d98e1a] rounded-xl flex items-center justify-center">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-black text-[#2d5f3f]">250+</div>
                  <div className="text-xs text-gray-600 font-semibold">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
        </SlideUp>

        {/* Write Review Button */}
        {!showForm && (
          <SlideUp delay={0.15}>
            <div className="mb-12 text-center">
              <button
                onClick={() => setShowForm(true)}
                className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#2d5f3f] to-[#1a3626] hover:from-[#1a3626] hover:to-[#2d5f3f] text-white font-bold py-4 px-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <MessageSquarePlus className="w-5 h-5 relative z-10" />
                <span className="relative z-10">Share Your Experience</span>
              </button>
            </div>
          </SlideUp>
        )}

        {/* Review Form */}
        {showForm && (
          <SlideUp delay={0.15}>
            <div className="mb-12">
              <ReviewForm
                onSubmit={handleSubmitReview}
                onCancel={() => setShowForm(false)}
              />
            </div>
          </SlideUp>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Rating Overview */}
          <div className="lg:col-span-1">
            <SlideUp delay={0.2}>
              <div className="sticky top-24">
                <RatingOverview
                  averageRating={averageRating}
                  totalReviews={totalReviews}
                  ratingDistribution={ratingDistribution}
                />
              </div>
            </SlideUp>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-2">
            <SlideUp delay={0.25}>
              <div className="space-y-6">
                {displayedReviews.length > 0 ? (
                  <>
                    {displayedReviews.map((review, index) => (
                      <div
                        key={review.id}
                        style={{ animationDelay: `${index * 0.1}s` }}
                        className="animate-slide-up"
                      >
                        <ReviewCard review={review} />
                      </div>
                    ))}
                    
                    {/* Load More Button */}
                    {hasMoreReviews && (
                      <div className="text-center pt-8">
                        <button
                          onClick={handleLoadMore}
                          className="group inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-[#2d5f3f] font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl border-2 border-[#2d5f3f]/20 transition-all duration-300"
                        >
                          <span>Load More Reviews</span>
                          <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                        </button>
                        <p className="text-sm text-gray-500 mt-3">
                          Showing {displayedReviews.length} of {allReviews.length} reviews
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="relative bg-white rounded-3xl shadow-xl border-2 border-gray-100 p-12 md:p-16 text-center overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#f5a623]/10 to-transparent rounded-3xl" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-[#2d5f3f]/10 to-transparent rounded-3xl" />
                    
                    <div className="relative">
                      <div className="w-20 h-20 bg-gradient-to-br from-[#2d5f3f]/10 to-[#f5a623]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <MessageSquarePlus className="w-10 h-10 text-[#2d5f3f]" />
                      </div>
                      <h3 className="text-3xl font-black text-[#1a1a1a] mb-3">
                        No Reviews Yet
                      </h3>
                      <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
                        Be the first to share your experience with SlimVitaOil and help others make informed decisions!
                      </p>
                      <button
                        onClick={() => setShowForm(true)}
                        className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#2d5f3f] to-[#1a3626] hover:from-[#1a3626] hover:to-[#2d5f3f] text-white font-bold py-4 px-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
                      >
                        <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        <Sparkles className="w-5 h-5 relative z-10" />
                        <span className="relative z-10">Write First Review</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </SlideUp>
          </div>
        </div>

        {/* Trust Section */}
        <SlideUp delay={0.3}>
          <div className="mt-20 relative bg-gradient-to-br from-[#2d5f3f] via-[#234a32] to-[#1a3626] text-white rounded-3xl shadow-2xl p-10 md:p-16 overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-24 translate-x-24" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#f5a623]/10 rounded-full translate-y-20 -translate-x-20" />
            
            <div className="relative text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-[#f5a623]" />
                <span className="text-sm font-bold uppercase tracking-wide">Customer First</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                Your Feedback Matters
              </h2>
              <p className="text-xl text-white/90 mb-12 leading-relaxed max-w-2xl mx-auto">
                We value every customer's opinion. Your reviews help us improve and assist other customers in making informed decisions.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <div className="text-5xl font-black mb-3">100%</div>
                  <div className="h-1 w-16 bg-[#f5a623] rounded-full mx-auto mb-3" />
                  <p className="text-white/90 font-semibold">Pure & Natural</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <div className="text-5xl font-black mb-3">24/7</div>
                  <div className="h-1 w-16 bg-[#f5a623] rounded-full mx-auto mb-3" />
                  <p className="text-white/90 font-semibold">Customer Support</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <div className="text-5xl font-black mb-3">{totalReviews}+</div>
                  <div className="h-1 w-16 bg-[#f5a623] rounded-full mx-auto mb-3" />
                  <p className="text-white/90 font-semibold">Happy Customers</p>
                </div>
              </div>
            </div>
          </div>
        </SlideUp>
      </div>
    </div>
  );
}