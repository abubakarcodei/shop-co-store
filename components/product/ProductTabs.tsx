"use client";

import { useState } from "react";
import { Star, SlidersHorizontal, ChevronDown, Check, MoreVertical } from "@/components/ui/icons";
import { Review } from "@/types/product";
import { PDP_REVIEWS } from "@/data/mock-data";

interface ProductTabsProps {
  details?: string[];
  faqs?: { question: string; answer: string }[];
}

export function ProductTabs({ details, faqs }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<"details" | "reviews" | "faqs">("reviews");
  const [reviewsList, setReviewsList] = useState<Review[]>(PDP_REVIEWS);
  const [isWriteReviewOpen, setIsWriteReviewOpen] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [newComment, setNewComment] = useState("");
  const [newRating, setNewRating] = useState(5);

  const defaultDetails = details || [
    "100% Premium Combed Cotton twill weave",
    "Soft wash fabric with bio-enzyme pre-shrink treatment",
    "Silkscreen eco-friendly water-based graphic print",
    "Reinforced double-stitched collar and hems for long-lasting durability",
    "Machine wash cold inside out with like colors",
  ];

  const defaultFaqs = faqs || [
    {
      question: "What is the fabric composition of this T-shirt?",
      answer: "It is crafted from 100% ethically sourced combed organic cotton, giving it a lightweight yet durable feel with natural breathability.",
    },
    {
      question: "How does the sizing fit?",
      answer: "The fit is modern regular. If you prefer a loose oversized streetwear drape, we recommend ordering one size up.",
    },
    {
      question: "What is your return & exchange policy?",
      answer: "We offer hassle-free 30-day returns and exchanges for all unworn garments with tags attached.",
    },
  ];

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !newComment.trim()) return;

    const newRev: Review = {
      id: `review-${Date.now()}`,
      author: authorName,
      rating: newRating,
      verified: true,
      comment: newComment,
      date: `Posted on ${new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })}`,
    };

    setReviewsList([newRev, ...reviewsList]);
    setAuthorName("");
    setNewComment("");
    setIsWriteReviewOpen(false);
  };

  return (
    <div className="mt-12 md:mt-16 w-full">
      {/* Tab Navigation Header (Figma 1:2: Line 5 + Line 7) */}
      <div className="flex border-b border-black/10 text-center">
        <button
          type="button"
          onClick={() => setActiveTab("details")}
          className={`flex-1 pb-4 text-base md:text-xl font-medium transition-colors relative border-b-2 -mb-px ${
            activeTab === "details"
              ? "text-black border-black font-semibold"
              : "text-black/50 hover:text-black border-transparent"
          }`}
        >
          Product Details
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("reviews")}
          className={`flex-1 pb-4 text-base md:text-xl font-medium transition-colors relative border-b-2 -mb-px ${
            activeTab === "reviews"
              ? "text-black border-black font-semibold"
              : "text-black/50 hover:text-black border-transparent"
          }`}
        >
          Rating & Reviews
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("faqs")}
          className={`flex-1 pb-4 text-base md:text-xl font-medium transition-colors relative border-b-2 -mb-px ${
            activeTab === "faqs"
              ? "text-black border-black font-semibold"
              : "text-black/50 hover:text-black border-transparent"
          }`}
        >
          FAQs
        </button>
      </div>

      {/* Tab 1: Product Details */}
      {activeTab === "details" && (
        <div className="py-8 space-y-4 max-w-3xl">
          <h3 className="font-bold text-lg text-black">Product Specifications</h3>
          <ul className="list-disc list-inside space-y-2 text-black/70 text-sm md:text-base leading-relaxed">
            {defaultDetails.map((detail, idx) => (
              <li key={idx}>{detail}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Tab 2: Rating & Reviews (Figma 1:2 and 35:1062) */}
      {activeTab === "reviews" && (
        <div className="py-8 space-y-6">
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-xl md:text-2xl text-black">All Reviews</h3>
              <span className="text-black/60 text-sm md:text-base font-normal">(451)</span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                className="p-3 rounded-full bg-[#F0F0F0] text-black hover:bg-neutral-200 transition"
                aria-label="Filter reviews"
              >
                <SlidersHorizontal className="w-4 h-4 rotate-90" />
              </button>

              <button
                type="button"
                className="hidden sm:flex items-center gap-2 bg-[#F0F0F0] px-4 py-3 rounded-full text-sm font-medium text-black hover:bg-neutral-200 transition"
              >
                <span>Latest</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsWriteReviewOpen(true)}
                className="flex-1 sm:flex-none bg-black text-white px-5 sm:px-6 py-3 rounded-full text-sm font-medium hover:bg-neutral-800 transition"
              >
                Write a Review
              </button>
            </div>
          </div>

          {/* Write a Review Modal */}
          {isWriteReviewOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
              <div className="bg-white rounded-[24px] max-w-md w-full p-6 space-y-4 shadow-2xl">
                <h4 className="font-bold text-xl text-black">Write a Customer Review</h4>
                <form onSubmit={handleAddReview} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-black/60 mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      placeholder="e.g. Samantha D."
                      className="w-full bg-[#F0F0F0] rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-black/60 mb-1">Rating</label>
                    <div className="flex gap-1 text-[#FFC633]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          className="p-1 hover:scale-110 transition"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= newRating ? "fill-current" : "text-neutral-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-black/60 mb-1">Review</label>
                    <textarea
                      required
                      rows={3}
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Share your experience with this product..."
                      className="w-full bg-[#F0F0F0] rounded-xl p-4 text-sm outline-none focus:ring-2 focus:ring-black/20 resize-none"
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsWriteReviewOpen(false)}
                      className="flex-1 py-3 rounded-full border border-black/10 font-medium text-sm hover:bg-neutral-100 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 rounded-full bg-black text-white font-medium text-sm hover:bg-neutral-800 transition"
                    >
                      Submit Review
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* 6 Reviews Grid (2 columns on desktop, 1 on mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {reviewsList.map((review) => (
              <div
                key={review.id}
                className="rounded-[20px] border border-black/10 p-6 md:p-7 space-y-3.5 bg-white hover:shadow-sm transition"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-[#FFC633]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 md:w-5 md:h-5 ${
                          i < Math.floor(review.rating)
                            ? "fill-current"
                            : i < review.rating
                            ? "fill-current opacity-60"
                            : "text-neutral-300"
                        }`}
                      />
                    ))}
                  </div>

                  <button className="text-black/40 hover:text-black p-1" aria-label="Review options">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <h5 className="font-bold text-base md:text-lg text-black">{review.author}</h5>
                  {review.verified && (
                    <span className="w-5 h-5 rounded-full bg-[#01AB31] flex items-center justify-center text-white">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  )}
                </div>

                <p className="text-black/60 text-sm md:text-base leading-relaxed">
                  &ldquo;{review.comment}&rdquo;
                </p>

                <p className="text-black/40 text-xs md:text-sm pt-1">
                  {review.date}
                </p>
              </div>
            ))}
          </div>

          {/* Load More Reviews Button */}
          <div className="pt-6 text-center">
            <button
              type="button"
              className="px-10 md:px-14 py-3.5 rounded-full border border-black/10 hover:border-black font-medium text-sm md:text-base text-black hover:bg-black hover:text-white transition"
            >
              Load More Reviews
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: FAQs */}
      {activeTab === "faqs" && (
        <div className="py-8 space-y-4 max-w-3xl">
          {defaultFaqs.map((faq, idx) => (
            <div key={idx} className="rounded-2xl border border-black/10 p-5 bg-[#FAFAFA] space-y-2">
              <h4 className="font-bold text-base text-black">{faq.question}</h4>
              <p className="text-black/70 text-sm leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
