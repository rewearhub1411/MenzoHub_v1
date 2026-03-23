"use client";

import { StarIcon } from "@heroicons/react/24/solid";

const testimonials = [
  {
    name: "Aman Sharma",
    role: "Fashion Blogger",
    content: "The quality of the Monarch Tee is unparalleled. It's rare to find such premium fabric at this price point. MenzoHub is my new go-to.",
    rating: 5,
  },
  {
    name: "Vikram Malhotra",
    role: "Entrepreneur",
    content: "I love the aggressive yet sophisticated aesthetic of the brand. The lion logo really resonates with my personal style.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "Creative Director",
    content: "Minimalist, clean, and extremely comfortable. The attention to detail in the stitching and fit is impressive.",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl text-foreground">What Men Say</h2>
          <div className="h-1 w-12 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <div key={i} className="bg-card p-8 rounded-2xl border border-border flex flex-col justify-between space-y-6 hover:border-primary/30 transition-colors group">
              <div className="space-y-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <StarIcon key={j} className={`h-4 w-4 ${j < testimonial.rating ? 'text-accent' : 'text-border'}`} />
                  ))}
                </div>
                <p className="text-foreground/90 leading-relaxed italic">"{testimonial.content}"</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-black">
                  {testimonial.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-foreground">{testimonial.name}</h4>
                  <p className="text-xs text-text-secondary">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
