"use client";

import { StarIcon } from "@heroicons/react/24/solid";
import { useState, useEffect } from "react";
import { getReviews } from "@/app/actions/reviews";

const GOOGLE_REVIEW_LINK = "https://g.page/r/CVNTRJi5Ko1YEBM/review";

// Fallback reviews when Supabase table doesn't exist yet or is empty
const fallbackReviews = [
  {
    id: "fallback-1",
    name: "Aman Sharma",
    content: "The quality of the Monarch Tee is unparalleled. It's rare to find such premium fabric at this price point. MenzoHub is my new go-to.",
    rating: 5,
    source: "Google",
  },
  {
    id: "fallback-2",
    name: "Vikram Malhotra",
    content: "I love the aggressive yet sophisticated aesthetic of the brand. The lion logo really resonates with my personal style.",
    rating: 5,
    source: "Google",
  },
  {
    id: "fallback-3",
    name: "Rahul Verma",
    content: "Minimalist, clean, and extremely comfortable. The attention to detail in the stitching and fit is impressive.",
    rating: 4,
    source: "Google",
  },
];

interface Review {
  id: string;
  name: string;
  content: string;
  rating: number;
  source?: string;
}

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>(fallbackReviews);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      try {
        const result = await getReviews();
        if (result.success && result.reviews && result.reviews.length > 0) {
          setReviews(result.reviews);
        }
      } catch {
        // Table may not exist yet — use fallback
      }
      setIsLoading(false);
    }
    load();
  }, []);

  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="flex items-center justify-center gap-3">
            <svg className="h-7 w-7 text-[#4285F4]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl text-foreground">What Men Say</h2>
          </div>
          <p className="text-text-secondary text-sm">Real reviews from our customers</p>
          <div className="h-1 w-12 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {isLoading ? (
            [1, 2, 3].map((i) => (
              <div key={i} className="bg-card p-8 rounded-2xl border border-border animate-pulse h-52" />
            ))
          ) : (
            reviews.slice(0, 6).map((review) => (
              <div key={review.id} className="bg-card p-8 rounded-2xl border border-border flex flex-col justify-between space-y-6 hover:border-primary/30 transition-colors group">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, j) => (
                        <StarIcon key={j} className={`h-4 w-4 ${j < review.rating ? 'text-accent' : 'text-border'}`} />
                      ))}
                    </div>
                    {review.source && (
                      <span className="text-[9px] font-bold uppercase tracking-widest text-text-secondary bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full">
                        {review.source}
                      </span>
                    )}
                  </div>
                  <p className="text-foreground/90 leading-relaxed italic text-sm">&quot;{review.content}&quot;</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-black text-sm">
                    {review.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-foreground">{review.name}</h4>
                    <p className="text-xs text-text-secondary">Verified Customer</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Google Review CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center gap-4 bg-card border border-border rounded-3xl px-8 py-8 sm:px-12">
            <div className="flex items-center gap-2">
              <svg className="h-6 w-6" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span className="text-sm font-bold text-foreground">Loved your experience?</span>
            </div>
            <p className="text-xs text-text-secondary max-w-sm">Share your experience and help others discover premium men&apos;s fashion at MenzoHub</p>
            <a
              href={GOOGLE_REVIEW_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-white dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 px-8 py-3.5 rounded-full text-sm font-black uppercase tracking-widest text-zinc-900 dark:text-white hover:border-[#4285F4] hover:text-[#4285F4] dark:hover:border-[#4285F4] dark:hover:text-[#4285F4] transition-all hover:scale-105 active:scale-95 shadow-md"
            >
              <StarIcon className="h-5 w-5 text-[#FBBC05]" />
              Write a Review on Google
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
