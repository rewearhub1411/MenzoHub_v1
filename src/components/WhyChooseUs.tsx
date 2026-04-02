"use client";

import { TruckIcon, ArrowPathIcon, ShieldCheckIcon, BanknotesIcon } from "@heroicons/react/24/outline";

const benefits = [
  {
    title: "Fast Delivery",
    description: "Express shipping worldwide",
    icon: TruckIcon,
  },
  {
    title: "Easy Returns",
    description: "30-day hassle-free return policy",
    icon: ArrowPathIcon,
  },
  {
    title: "Premium Quality",
    description: "Crafted with the finest materials",
    icon: ShieldCheckIcon,
  },
  {
    title: "Affordable Luxury",
    description: "High-end style at fair prices",
    icon: BanknotesIcon,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-background py-24 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-4 group">
              <div className="p-4 rounded-2xl bg-section text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary group-hover:scale-110">
                <benefit.icon className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-black uppercase tracking-widest">{benefit.title}</h3>
                <p className="text-sm text-text-secondary">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
