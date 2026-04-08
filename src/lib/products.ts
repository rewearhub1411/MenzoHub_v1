export type Product = {
    id: string | number;
    name: string;
    description: string;
    price: string | number;
    imageSrc: string;
    imageAlt: string;
    category: string;
    isFeatured: boolean;
    isTrending?: boolean;
    color?: string;
    colors?: { name: string; images: string[] }[];
    sizes?: { name: string; price: number; stock: number }[];
    additional_images?: string[];
    salesCount?: number;
    stock_quantity?: number;
    brand?: string;
    original_price?: number | string;
    discount?: string;
};

export const products: Product[] = [
    {
        id: 1,
        name: "Premium Cotton Slim Fit Shirt",
        description: "Crafted from 100% premium cotton, this slim-fit shirt offers both comfort and style. Perfect for formal and semi-formal occasions.",
        price: 1899,
        imageSrc: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80",
        imageAlt: "White premium cotton shirt",
        category: "Shirts",
        isFeatured: true,
        colors: [{ name: "White", images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80"] }],
        sizes: [
            { name: "S", price: 1899, stock: 10 },
            { name: "M", price: 1899, stock: 15 },
            { name: "L", price: 1999, stock: 20 },
            { name: "XL", price: 1999, stock: 10 }
        ],
        salesCount: 1240,
        stock_quantity: 55
    },
    {
        id: 2,
        name: "Classic Indigo Denim",
        description: "Timeless indigo denim jeans with a modern slim-straight cut. Durable, stylish, and built to last.",
        price: 2499,
        imageSrc: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80",
        imageAlt: "Indigo denim jeans",
        category: "Jeans",
        isFeatured: true,
        colors: [{ name: "Indigo", images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80"] }],
        sizes: [
            { name: "30", price: 2499, stock: 5 },
            { name: "32", price: 2499, stock: 10 },
            { name: "34", price: 2599, stock: 8 }
        ],
        salesCount: 850,
        stock_quantity: 23
    }
];

export function getProductById(id: string | number): Product | undefined {
    return products.find(p => p.id.toString() === id.toString());
}

export function mapSupabaseProduct(sp: any): Product {
    return {
        id: sp.id,
        name: sp.name,
        description: sp.description || "",
        price: sp.price,
        imageSrc: sp.image_url || "",
        imageAlt: sp.name,
        category: sp.category || "Uncategorized",
        isFeatured: sp.is_featured || false,
        isTrending: sp.is_trending || false,
        stock_quantity: sp.stock_quantity || 0,
        colors: Array.isArray(sp.colors) ? sp.colors : [],
        sizes: Array.isArray(sp.sizes) ? sp.sizes : [],
        additional_images: sp.additional_images || [],
        brand: sp.brand || "",
        original_price: sp.original_price || null,
        discount: sp.discount || ""
    };
}
