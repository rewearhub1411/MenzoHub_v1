"use client";

import { XMarkIcon } from "@heroicons/react/24/outline";

interface SizeGuideProps {
    isOpen: boolean;
    onClose: () => void;
}

const sizeData = [
    { size: "S", chest: '36"', waist: '30"', length: '27"' },
    { size: "M", chest: '38"', waist: '32"', length: '28"' },
    { size: "L", chest: '40"', waist: '34"', length: '29"' },
    { size: "XL", chest: '42"', waist: '36"', length: '30"' },
    { size: "XXL", chest: '44"', waist: '38"', length: '31"' },
];

export default function SizeGuide({ isOpen, onClose }: SizeGuideProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />
            <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white dark:bg-background shadow-2xl ring-1 ring-zinc-900/10 dark:ring-white/10">
                <div className="flex items-center justify-between border-b border-zinc-100 dark:border-border px-6 py-4">
                    <h2 className="text-xl font-black uppercase italic tracking-tighter text-zinc-900 dark:text-foreground">
                        Size Guide
                    </h2>
                    <button
                        onClick={onClose}
                        className="rounded-full p-2 text-text-secondary hover:bg-zinc-100 dark:hover:bg-card transition-colors"
                    >
                        <XMarkIcon className="h-6 w-6" />
                    </button>
                </div>

                <div className="px-6 py-8">
                    <p className="mb-6 text-[10px] font-black uppercase tracking-widest text-text-secondary italic">
                        Measurements are in inches. Regular Fit.
                    </p>

                    <div className="overflow-hidden rounded-2xl border border-zinc-100 dark:border-border">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-zinc-50 dark:bg-card/50">
                                <tr>
                                    <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-text-secondary">Size</th>
                                    <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-text-secondary">Chest</th>
                                    <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-text-secondary">Waist</th>
                                    <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-text-secondary">Length</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                                {sizeData.map((row) => (
                                    <tr key={row.size} className="hover:bg-zinc-50 dark:hover:bg-card/30 transition-colors">
                                        <td className="px-4 py-3 font-black text-zinc-900 dark:text-foreground italic">{row.size}</td>
                                        <td className="px-4 py-3 font-medium text-zinc-600 dark:text-text-secondary">{row.chest}</td>
                                        <td className="px-4 py-3 font-medium text-zinc-600 dark:text-text-secondary">{row.waist}</td>
                                        <td className="px-4 py-3 font-medium text-zinc-600 dark:text-text-secondary">{row.length}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-8 space-y-4">
                        <div className="flex gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-card/50 border border-zinc-100 dark:border-border">
                            <div className="h-2 w-2 mt-1.5 rounded-full bg-card dark:bg-white flex-shrink-0" />
                            <p className="text-[10px] font-bold text-text-secondary uppercase leading-relaxed">
                                <span className="text-zinc-900 dark:text-foreground font-black italic">How to measure:</span> Place the tape measure at the fullest part of your chest and wrap it around your body.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-zinc-50 dark:bg-card/50 px-6 py-4 flex justify-end">
                    <button
                        onClick={onClose}
                        className="text-[10px] font-black uppercase tracking-widest text-zinc-900 dark:text-foreground border-b-2 border-zinc-900 dark:border-white pb-0.5 hover:text-text-secondary dark:hover:text-text-secondary transition-colors"
                    >
                        Got it
                    </button>
                </div>
            </div>
        </div>
    );
}
