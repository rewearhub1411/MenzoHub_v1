"use client";

import AdminLayout from "@/components/AdminLayout";
import ProductModal from "@/components/ProductModal";
import {
    getProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    addProducts,
    toggleTrending
} from "@/app/actions/products";
import {
    PlusIcon,
    PencilSquareIcon,
    TrashIcon,
    MagnifyingGlassIcon,
    FunnelIcon,
    ArrowUpOnSquareIcon,
    FireIcon
} from "@heroicons/react/24/outline";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function AdminProducts() {
    const [products, setProducts] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any>(null);
    const [isImporting, setIsImporting] = useState(false);
    const csvInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    async function fetchProducts() {
        setIsLoading(true);
        const result = await getProducts();
        if (result.success) {
            setProducts(result.products || []);
        }
        setIsLoading(false);
    }

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    async function handleSave(formData: any) {
        if (editingProduct) {
            const result = await updateProduct(editingProduct.id, formData);
            if (result.success) {
                setProducts(products.map(p => p.id === editingProduct.id ? result.product : p));
                setIsModalOpen(false);
                setEditingProduct(null);
            } else {
                alert(`Error updating product: ${result.error}`);
            }
        } else {
            const result = await addProduct(formData);
            if (result.success) {
                setProducts([result.product, ...products]);
                setIsModalOpen(false);
                setEditingProduct(null);
            } else {
                alert(`Error adding product: ${result.error}`);
            }
        }
    }

    async function handleDelete(productId: string) {
        if (confirm("Are you sure you want to delete this product?")) {
            const result = await deleteProduct(productId);
            if (result.success) {
                setProducts(products.filter(p => p.id !== productId));
            }
        }
    }

    async function handleBulkUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsImporting(true);
        const reader = new FileReader();
        reader.onload = async (event) => {
            const text = event.target?.result as string;
            const lines = text.split('\n');
            const headers = lines[0].split(',').map(h => h.trim());

            const newProducts = lines.slice(1).filter(line => line.trim() !== '').map(line => {
                const values = line.split(',').map(v => v.trim());
                const product: any = {};
                headers.forEach((header, index) => {
                    const value = values[index];
                    if (header === 'price' || header === 'stock_quantity') {
                        product[header] = parseFloat(value) || 0;
                    } else if (header === 'is_featured') {
                        product[header] = value.toLowerCase() === 'true';
                    } else if (header === 'colors') {
                        product[header] = value ? value.split('|').map(v => v.trim()) : [];
                    } else if (header === 'additional_images') {
                        product[header] = value ? value.split('|').map(v => v.trim()) : [];
                    } else if (header === 'sizes') {
                        // Expected format: S:10|M:5|L:20
                        const sizesObj: { [key: string]: number } = {};
                        if (value) {
                            value.split('|').forEach(pair => {
                                const [size, qty] = pair.split(':');
                                if (size && qty) sizesObj[size.trim()] = parseInt(qty.trim()) || 0;
                            });
                        }
                        product[header] = sizesObj;

                        // Recalculate stock if sizes provided
                        if (Object.keys(sizesObj).length > 0) {
                            product['stock_quantity'] = Object.values(sizesObj).reduce((a, b) => a + b, 0);
                        }
                    } else {
                        product[header] = value;
                    }
                });
                return product;
            });

            if (newProducts.length > 0) {
                const result = await addProducts(newProducts);
                if (result.success) {
                    alert(`Successfully imported ${result.products?.length} products`);
                    fetchProducts();
                } else {
                    alert(`Error importing products: ${result.error}`);
                }
            }
            setIsImporting(false);
            if (csvInputRef.current) csvInputRef.current.value = '';
        };
        reader.readAsText(file);
    }

    return (
        <AdminLayout>
            <div className="space-y-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter text-zinc-900 dark:text-foreground uppercase italic">
                            Inventory
                        </h1>
                        <p className="text-sm font-bold text-text-secondary uppercase tracking-widest mt-2">
                            Manage your product catalog
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <input
                            type="file"
                            ref={csvInputRef}
                            onChange={handleBulkUpload}
                            accept=".csv"
                            className="hidden"
                        />
                        <button
                            onClick={() => csvInputRef.current?.click()}
                            disabled={isImporting}
                            className="flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-6 py-3 text-[10px] font-black uppercase tracking-widest text-text-secondary hover:border-zinc-900 hover:text-zinc-900 dark:border-border dark:bg-card dark:hover:border-white transition-all shadow-sm italic disabled:opacity-50"
                        >
                            <ArrowUpOnSquareIcon className="h-4 w-4" />
                            {isImporting ? "Importing..." : "Bulk Import (CSV)"}
                        </button>
                        <button
                            onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
                            className="flex items-center justify-center gap-2 rounded-full bg-card px-6 py-3 text-[10px] font-black uppercase tracking-widest text-foreground hover:bg-card dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 transition-all shadow-lg italic"
                        >
                            <PlusIcon className="h-4 w-4" />
                            Add New Product
                        </button>
                    </div>
                </div>

                {/* Filters & Search */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                        <MagnifyingGlassIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-secondary" />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full rounded-2xl border-zinc-200 py-3 pl-12 pr-4 text-sm font-bold uppercase tracking-tight focus:ring-2 focus:ring-zinc-900 dark:border-border dark:bg-card dark:text-foreground dark:focus:ring-foreground transition-all outline-none"
                        />
                    </div>
                    <button className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-6 py-3 text-[10px] font-black uppercase tracking-widest text-text-secondary hover:border-zinc-900 hover:text-zinc-900 dark:border-border dark:bg-card dark:hover:border-white dark:hover:text-foreground transition-all">
                        <FunnelIcon className="h-4 w-4" />
                        Filters
                    </button>
                </div>

                {/* Products Table */}
                <div className="rounded-2xl border border-zinc-200 bg-white p-2 shadow-sm dark:border-border dark:bg-card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm border-separate border-spacing-y-2">
                            <thead>
                                <tr className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">
                                    <th className="px-6 pb-2">Product</th>
                                    <th className="px-6 pb-2">Category</th>
                                    <th className="px-6 pb-2">Price</th>
                                    <th className="px-6 pb-2">Inventory</th>
                                    <th className="px-6 pb-2 text-center">Trending</th>
                                    <th className="px-6 pb-2 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {isLoading ? (
                                    [1, 2, 3].map(i => (
                                        <tr key={i} className="animate-pulse">
                                            <td colSpan={6} className="px-6 py-8 bg-zinc-50 dark:bg-zinc-800/20 rounded-xl" />
                                        </tr>
                                    ))
                                ) : filteredProducts.length > 0 ? (
                                    filteredProducts.map((product) => (
                                        <tr key={product.id} className="group transition-all hover:bg-zinc-50 dark:hover:bg-card/50">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-12 w-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 overflow-hidden relative border border-zinc-100 dark:border-border">
                                                        {product.image_url ? (
                                                            <Image
                                                                src={product.image_url}
                                                                alt={product.name}
                                                                fill
                                                                className="object-cover"
                                                            />
                                                        ) : (
                                                            <div className="flex items-center justify-center h-full w-full text-foreground/80">
                                                                <PlusIcon className="h-6 w-6" />
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-zinc-900 dark:text-foreground uppercase tracking-tight truncate max-w-[200px]">
                                                            {product.name}
                                                        </p>
                                                        <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">
                                                            ID: {product.id.slice(0, 8)}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
                                                    {product.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 font-black text-zinc-900 dark:text-foreground italic">
                                                ₹{product.price.toLocaleString()}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="h-1.5 w-12 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                                                        <div
                                                            className={`h-full ${product.stock_quantity < 10 ? 'bg-red-500' : 'bg-emerald-500'}`}
                                                            style={{ width: `${Math.min(100, (product.stock_quantity / 50) * 100)}%` }}
                                                        />
                                                    </div>
                                                    <span className="text-xs font-bold text-zinc-900 dark:text-foreground">{product.stock_quantity}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <button
                                                    onClick={async () => {
                                                        const newVal = !product.is_trending;
                                                        const result = await toggleTrending(product.id, newVal);
                                                        if (result.success) {
                                                            setProducts(products.map(p => p.id === product.id ? { ...p, is_trending: newVal } : p));
                                                        }
                                                    }}
                                                    className={`p-2 rounded-xl transition-all border ${
                                                        product.is_trending
                                                            ? 'text-orange-500 bg-orange-50 border-orange-200 dark:bg-orange-900/20 dark:border-orange-800'
                                                            : 'text-text-secondary border-transparent hover:text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20'
                                                    }`}
                                                    title={product.is_trending ? 'Remove from Trending' : 'Add to Trending'}
                                                >
                                                    <FireIcon className="h-5 w-5" />
                                                </button>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        onClick={() => { setEditingProduct(product); setIsModalOpen(true); }}
                                                        className="p-2 rounded-xl text-text-secondary hover:text-zinc-900 hover:bg-white dark:hover:text-foreground dark:hover:bg-card transition-all border border-transparent hover:border-zinc-200 dark:hover:border-border"
                                                    >
                                                        <PencilSquareIcon className="h-5 w-5" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(product.id)}
                                                        className="p-2 rounded-xl text-text-secondary hover:text-red-500 hover:bg-red-50 dark:hover:text-red-400 dark:hover:bg-red-900/20 transition-all border border-transparent hover:border-red-100 dark:hover:border-red-900/30"
                                                    >
                                                        <TrashIcon className="h-5 w-5" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-text-secondary font-bold uppercase tracking-widest italic">
                                            No products found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <ProductModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                product={editingProduct}
            />
        </AdminLayout>
    );
}
