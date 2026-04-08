"use client";

import { useState, useEffect, useRef } from "react";
import { XMarkIcon, PhotoIcon, ArrowUpTrayIcon, ArrowPathIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
import { uploadProductImage } from "@/app/actions/products";

interface SizeVariant {
    name: string;
    price: number;
    stock: number;
}

interface ColorVariant {
    name: string;
    images: string[];
}

interface ProductModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (product: any) => void;
    product?: any;
}

export default function ProductModal({ isOpen, onClose, onSave, product }: ProductModalProps) {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: 0,
        category: "",
        image_url: "",
        additional_images: [] as string[],
        colors: [] as ColorVariant[],
        sizes: [] as SizeVariant[],
        stock_quantity: 0,
        is_featured: false,
        is_trending: false,
        brand: "",
        original_price: 0,
        discount: ""
    });
    const [isUploading, setIsUploading] = useState(false);
    const [sizeType, setSizeType] = useState<'alpha' | 'numeric'>('alpha');
    const [newColorName, setNewColorName] = useState("");

    const fileInputRef = useRef<HTMLInputElement>(null);
    const galleryInputRef = useRef<HTMLInputElement>(null);
    const colorGalleryInputRef = useRef<HTMLInputElement>(null);
    const [activeColorForUpload, setActiveColorForUpload] = useState<string | null>(null);

    const ALPHA_SIZES = ["S", "M", "L", "XL", "XXL"];
    const NUMERIC_SIZES = ["28", "30", "32", "34", "36", "38", "40"];

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || "",
                description: product.description || "",
                price: product.price || 0,
                category: product.category || "",
                image_url: product.image_url || "",
                additional_images: product.additional_images || [],
                colors: Array.isArray(product.colors) ? product.colors : [],
                sizes: Array.isArray(product.sizes) ? product.sizes : [],
                stock_quantity: product.stock_quantity || 0,
                is_featured: product.is_featured || false,
                is_trending: product.is_trending || false,
                brand: product.brand || "",
                original_price: product.original_price || 0,
                discount: product.discount || ""
            });
            // Detect size type
            const existingSizes = product.sizes || [];
            if (existingSizes.some((s: any) => NUMERIC_SIZES.includes(s.name))) {
                setSizeType('numeric');
            }
        } else {
            setFormData({
                name: "",
                description: "",
                price: 0,
                category: "",
                image_url: "",
                additional_images: [],
                colors: [],
                sizes: [],
                stock_quantity: 0,
                is_featured: false,
                is_trending: false,
                brand: "",
                original_price: 0,
                discount: ""
            });
        }
    }, [product, isOpen]);

    const handleSizeToggle = (size: string) => {
        const currentSizes = [...formData.sizes];
        const index = currentSizes.findIndex(s => s.name === size);

        if (index > -1) {
            currentSizes.splice(index, 1);
        } else {
            currentSizes.push({ name: size, price: formData.price, stock: 0 });
        }

        const totalStock = currentSizes.reduce((acc, s) => acc + s.stock, 0);
        setFormData({ ...formData, sizes: currentSizes, stock_quantity: totalStock });
    };

    const updateSizeData = (size: string, field: 'price' | 'stock', value: number) => {
        const currentSizes = formData.sizes.map(s =>
            s.name === size ? { ...s, [field]: value } : s
        );
        const totalStock = currentSizes.reduce((acc, s) => acc + (s.stock || 0), 0);
        setFormData({ ...formData, sizes: currentSizes, stock_quantity: totalStock });
    };

    const handleAddColor = () => {
        if (!newColorName.trim()) return;
        if (formData.colors.find(c => c.name.toLowerCase() === newColorName.toLowerCase())) return;

        setFormData({
            ...formData,
            colors: [...formData.colors, { name: newColorName.trim(), images: [] }]
        });
        setNewColorName("");
    };

    const handleUploadForColor = (colorName: string) => {
        setActiveColorForUpload(colorName);
        colorGalleryInputRef.current?.click();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-card rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-border animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between p-6 border-b border-zinc-100 dark:border-border">
                    <h2 className="text-xl font-black italic uppercase text-zinc-900 dark:text-foreground">
                        {product ? "Edit Advanced Product" : "New Advanced Product"}
                    </h2>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-card transition-all">
                        <XMarkIcon className="h-6 w-6 text-text-secondary" />
                    </button>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="p-8 space-y-8 max-h-[80vh] overflow-y-auto custom-scrollbar">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="col-span-2">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Product Name</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="mt-2 w-full rounded-xl border-zinc-200 p-3 text-sm font-bold uppercase tracking-tight focus:ring-2 focus:ring-zinc-900 dark:border-border dark:bg-background dark:text-foreground outline-none"
                            />
                        </div>

                        <div>
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Category</label>
                            <input
                                type="text"
                                required
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                className="mt-2 w-full rounded-xl border-zinc-200 p-3 text-sm font-bold uppercase tracking-tight focus:ring-2 focus:ring-zinc-900 dark:border-border dark:bg-background dark:text-foreground outline-none"
                            />
                        </div>

                        <div>
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Brand Name</label>
                            <input
                                type="text"
                                value={formData.brand}
                                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                                className="mt-2 w-full rounded-xl border-zinc-200 p-3 text-sm font-bold uppercase tracking-tight focus:ring-2 focus:ring-zinc-900 dark:border-border dark:bg-background dark:text-foreground outline-none"
                                placeholder="e.g. CAMPUS SUTRA"
                            />
                        </div>

                        <div>
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Selling Price (₹)</label>
                            <input
                                type="number"
                                required
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                                className="mt-2 w-full rounded-xl border-zinc-200 p-3 text-sm font-bold italic focus:ring-2 focus:ring-zinc-900 dark:border-border dark:bg-background dark:text-foreground outline-none"
                            />
                        </div>

                        <div>
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Original Price (₹) - Strikethrough</label>
                            <input
                                type="number"
                                value={formData.original_price}
                                onChange={(e) => setFormData({ ...formData, original_price: parseFloat(e.target.value) })}
                                className="mt-2 w-full rounded-xl border-zinc-200 p-3 text-sm font-bold italic focus:ring-2 focus:ring-zinc-900 dark:border-border dark:bg-background dark:text-foreground outline-none"
                                placeholder="e.g. 1499"
                            />
                        </div>

                        <div>
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Discount Tag</label>
                            <input
                                type="text"
                                value={formData.discount}
                                onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                                className="mt-2 w-full rounded-xl border-zinc-200 p-3 text-sm font-bold focus:ring-2 focus:ring-zinc-900 dark:border-border dark:bg-background dark:text-foreground outline-none"
                                placeholder="e.g. 80% off"
                            />
                        </div>

                        {/* Trending Toggle */}
                        <div className="col-span-1 sm:col-span-2 flex items-center gap-4 py-2">
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.is_trending}
                                    onChange={(e) => setFormData({ ...formData, is_trending: e.target.checked })}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-orange-500"></div>
                            </label>
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">🔥 Mark as Trending</span>
                                <p className="text-[9px] text-text-secondary mt-0.5">This product will appear in the &quot;Trending Now&quot; section on the homepage</p>
                            </div>
                        </div>

                        <div className="col-span-1 sm:col-span-2">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Description</label>
                            <textarea
                                rows={2}
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="mt-2 w-full rounded-xl border-zinc-200 p-3 text-xs font-bold dark:border-border dark:bg-background dark:text-foreground outline-none"
                            />
                        </div>

                        {/* Sizes with Individual Pricing */}
                        <div className="col-span-2 space-y-4 py-4 border-y border-zinc-100 dark:border-border">
                            <div className="flex items-center justify-between">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Size Inventory & Pricing</label>
                                <div className="flex rounded-lg bg-zinc-100 dark:bg-zinc-800 p-1">
                                    <button
                                        type="button"
                                        onClick={() => setSizeType('alpha')}
                                        className={`px-3 py-1 text-[8px] font-black uppercase tracking-widest rounded-md transition-all ${sizeType === 'alpha' ? 'bg-white dark:bg-zinc-700 shadow-sm' : 'text-text-secondary'}`}
                                    >
                                        Alpha (S-XXL)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setSizeType('numeric')}
                                        className={`px-3 py-1 text-[8px] font-black uppercase tracking-widest rounded-md transition-all ${sizeType === 'numeric' ? 'bg-white dark:bg-zinc-700 shadow-sm' : 'text-text-secondary'}`}
                                    >
                                        Numeric (28-40)
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {(sizeType === 'alpha' ? ALPHA_SIZES : NUMERIC_SIZES).map(size => (
                                    <button
                                        key={size}
                                        type="button"
                                        onClick={() => handleSizeToggle(size)}
                                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all border ${formData.sizes.find(s => s.name === size)
                                            ? 'bg-card text-foreground border-zinc-900 dark:bg-white dark:text-black dark:border-white'
                                            : 'text-text-secondary border-zinc-200 dark:border-border hover:border-zinc-400'
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>

                            {formData.sizes.length > 0 && (
                                <div className="mt-4 space-y-3">
                                    {formData.sizes.map(size => (
                                        <div key={size.name} className="flex items-center gap-4 bg-zinc-50 dark:bg-background p-3 rounded-xl border border-zinc-100 dark:border-border">
                                            <span className="w-8 text-[10px] font-black uppercase text-text-secondary">{size.name}</span>
                                            <div className="flex-1 grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="text-[8px] font-black text-text-secondary uppercase">Price (₹)</label>
                                                    <input
                                                        type="number"
                                                        value={size.price}
                                                        onChange={(e) => updateSizeData(size.name, 'price', parseFloat(e.target.value))}
                                                        className="w-full bg-transparent border-b border-zinc-200 dark:border-border py-1 text-[10px] font-bold outline-none focus:border-zinc-900 dark:focus:border-white"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-[8px] font-black text-text-secondary uppercase">Stock Qty</label>
                                                    <input
                                                        type="number"
                                                        value={size.stock}
                                                        onChange={(e) => updateSizeData(size.name, 'stock', parseInt(e.target.value))}
                                                        className="w-full bg-transparent border-b border-zinc-200 dark:border-border py-1 text-[10px] font-bold outline-none focus:border-zinc-900 dark:focus:border-white"
                                                    />
                                                </div>
                                            </div>
                                            <button type="button" onClick={() => handleSizeToggle(size.name)} className="text-foreground/80 hover:text-red-500">
                                                <XMarkIcon className="h-4 w-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Colors with Image Mapping */}
                        <div className="col-span-2 space-y-6">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Color Variants & Image Sets</label>

                            <div className="flex items-center gap-2">
                                <input
                                    type="text"
                                    placeholder="Enter color name (e.g. Royal Blue)"
                                    value={newColorName}
                                    onChange={(e) => setNewColorName(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddColor())}
                                    className="flex-1 rounded-xl border border-zinc-200 bg-transparent p-3 text-xs font-bold dark:border-border outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={handleAddColor}
                                    className="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-3 text-zinc-600 dark:text-foreground/80 hover:bg-card hover:text-foreground transition-all"
                                >
                                    <PlusIcon className="h-5 w-5" />
                                </button>
                            </div>

                            <div className="space-y-6">
                                {formData.colors.map((color, colorIdx) => (
                                    <div key={color.name} className="space-y-3 p-4 rounded-2xl border border-zinc-100 dark:border-border bg-zinc-50 dark:bg-zinc-950/50 relative group">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-900 dark:text-foreground italic">{color.name}</span>
                                            <button
                                                type="button"
                                                onClick={() => setFormData({ ...formData, colors: formData.colors.filter(c => c.name !== color.name) })}
                                                className="text-foreground/80 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <TrashIcon className="h-4 w-4" />
                                            </button>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            {color.images.map((img, imgIdx) => (
                                                <div key={imgIdx} className="h-16 w-16 rounded-lg overflow-hidden border border-zinc-200 dark:border-border relative group/img">
                                                    <img src={img} className="h-full w-full object-cover" alt={`${color.name} variant`} />
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const newCols = [...formData.colors];
                                                            newCols[colorIdx].images.splice(imgIdx, 1);
                                                            setFormData({ ...formData, colors: newCols });
                                                        }}
                                                        className="absolute inset-0 bg-black/40 text-foreground flex items-center justify-center opacity-0 group-hover/img:opacity-100"
                                                    >
                                                        <XMarkIcon className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            ))}
                                            <button
                                                type="button"
                                                onClick={() => handleUploadForColor(color.name)}
                                                className="h-16 w-16 rounded-lg border-2 border-dashed border-zinc-200 dark:border-border flex items-center justify-center text-foreground/80 hover:border-zinc-400 hover:text-text-secondary"
                                            >
                                                <PlusIcon className="h-5 w-5" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Global Media Gallery */}
                        <div className="col-span-2 space-y-4 pt-4 border-t border-zinc-100 dark:border-border">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Global Primary Image (Base)</label>

                            <div className="flex items-center gap-4">
                                <div className="h-32 w-32 rounded-2xl border-2 border-dashed border-zinc-200 dark:border-border flex items-center justify-center bg-zinc-50 dark:bg-background overflow-hidden relative group">
                                    {formData.image_url ? (
                                        <>
                                            <img src={formData.image_url} alt="Primary" className="h-full w-full object-cover" />
                                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button type="button" onClick={() => fileInputRef.current?.click()} className="text-foreground">
                                                    <ArrowPathIcon className="h-6 w-6" />
                                                </button>
                                            </div>
                                        </>
                                    ) : (
                                        <button type="button" onClick={() => fileInputRef.current?.click()} className="flex flex-col items-center gap-2 text-foreground/80">
                                            <PhotoIcon className="h-8 w-8" />
                                            <span className="text-[8px] font-black uppercase tracking-widest">Select Main Image</span>
                                        </button>
                                    )}
                                    {isUploading && (
                                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                            <div className="h-6 w-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 space-y-2">
                                    <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest leading-loose">
                                        This is the first image customers see in listings.<br />
                                        PNG, JPG, or WEBP (Max 5MB).
                                    </p>
                                    <input
                                        type="text"
                                        value={formData.image_url}
                                        onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                                        placeholder="Or paste image URL here..."
                                        className="w-full bg-transparent border-b border-zinc-200 dark:border-border py-2 text-[10px] font-bold italic outline-none"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-full px-8 py-4 text-[10px] font-black uppercase tracking-widest text-text-secondary hover:text-zinc-900 dark:hover:text-foreground transition-all shadow-sm italic underline decoration-zinc-200 underline-offset-4"
                        >
                            Discard
                        </button>
                        <button
                            type="submit"
                            className="rounded-full bg-card px-10 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-foreground hover:bg-card dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 transition-all shadow-xl italic"
                        >
                            {product ? "Update Product" : "Save Product"}
                        </button>
                    </div>
                </form>

                {/* Hidden File Inputs */}
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                            setIsUploading(true);
                            const mail = new FormData();
                            mail.append('file', file);
                            const res = await uploadProductImage(mail);
                            if (res.success && res.publicUrl) {
                                setFormData(prev => ({ ...prev, image_url: res.publicUrl as string }));
                            }
                            setIsUploading(false);
                        }
                    }}
                />

                <input
                    type="file"
                    ref={colorGalleryInputRef}
                    className="hidden"
                    accept="image/*"
                    multiple
                    onChange={async (e) => {
                        const files = Array.from(e.target.files || []);
                        if (files.length > 0 && activeColorForUpload) {
                            setIsUploading(true);
                            const promises = files.map(file => {
                                const fd = new FormData();
                                fd.append('file', file);
                                return uploadProductImage(fd);
                            });
                            const results = await Promise.all(promises);
                            const urls = results.filter(r => r.success && r.publicUrl).map(r => r.publicUrl as string);

                            setFormData(prev => ({
                                ...prev,
                                colors: prev.colors.map(c =>
                                    c.name === activeColorForUpload ? { ...c, images: [...c.images, ...urls] } : c
                                )
                            }));
                            setIsUploading(false);
                            setActiveColorForUpload(null);
                        }
                    }}
                />
            </div>
            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #3f3f46; border-radius: 10px; }
            `}</style>
        </div>
    );
}
