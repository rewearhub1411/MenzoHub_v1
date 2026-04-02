import { getProductById, products, mapSupabaseProduct, Product } from "@/lib/products";
import { getProduct } from "@/app/actions/products";
import { notFound } from "next/navigation";
import ProductView from "@/components/ProductView";
import RelatedProducts from "@/components/RelatedProducts";
import Link from "next/link";
import { Metadata } from "next";

type PageProps = {
    params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    try {
        const { id } = await params;
        let product: Product | undefined;

        if (id.includes('-')) {
            const result = await getProduct(id);
            if (result.success && result.product) {
                product = mapSupabaseProduct(result.product);
            }
        } else {
            product = getProductById(id);
        }

        if (!product) {
            return {
                title: "Product Not Found | MenzoHub",
            };
        }

        const price = typeof product.price === 'number' ? `₹${product.price.toLocaleString()}` : product.price;

        return {
            title: `${product.name} | MenzoHub Jabalpur`,
            description: `${product.name} at ${price}. ${product.description?.slice(0, 150) || ""}... Shop premium men's wear in Jabalpur at ITI Chungi Naka.`,
            openGraph: {
                title: `${product.name} | MenzoHub`,
                description: product.description?.slice(0, 160) || "",
                images: [{ url: product.imageSrc }],
            },
        };
    } catch (e) {
        return { title: "Product Detail | MenzoHub" };
    }
}

export async function generateStaticParams() {
    return products.map((product) => ({
        id: product.id.toString(),
    }));
}

export default async function ProductPage({ params }: PageProps) {
    const { id } = await params;
    let product: Product | undefined;

    try {
        // Check if it's a UUID (Supabase ID usually contains hyphens)
        if (id.includes('-')) {
            const result = await getProduct(id);
            if (result.success && result.product) {
                product = mapSupabaseProduct(result.product);
            } else if (result.error) {
                console.error("ProductPage: Fetch error:", result.error);
            }
        } else {
            product = getProductById(id);
        }
    } catch (err) {
        console.error("ProductPage: Unexpected error during fetch:", err);
    }

    if (!product) {
        notFound();
    }

    return (
        <div className="bg-background px-4 sm:px-6 lg:px-8 min-h-screen">
            <div className="mx-auto max-w-2xl py-8 sm:py-16 lg:max-w-7xl">

                {/* Breadcrumbs */}
                <nav aria-label="Breadcrumb" className="mb-8 hidden sm:flex">
                    <ol role="list" className="flex items-center space-x-2">
                        <li>
                            <Link href="/" className="text-[10px] font-black uppercase tracking-widest text-text-secondary hover:text-foreground transition-all italic">
                                Home
                            </Link>
                        </li>
                        <li>
                            <div className="flex items-center">
                                <svg width={16} height={20} viewBox="0 0 16 20" fill="currentColor" aria-hidden="true" className="h-5 w-4 text-zinc-800">
                                    <path d="M5.697 4.34L8.98 16.532h1.327L7.025 4.341H5.697z" />
                                </svg>
                                <Link href="/products" className="ml-2 text-[10px] font-black uppercase tracking-widest text-text-secondary hover:text-foreground transition-all italic">
                                    Collection
                                </Link>
                            </div>
                        </li>
                        <li>
                            <div className="flex items-center">
                                <svg width={16} height={20} viewBox="0 0 16 20" fill="currentColor" aria-hidden="true" className="h-5 w-4 text-zinc-800">
                                    <path d="M5.697 4.34L8.98 16.532h1.327L7.025 4.341H5.697z" />
                                </svg>
                                <span aria-current="page" className="ml-2 text-[10px] font-black uppercase tracking-widest text-foreground italic">
                                    {product.name}
                                </span>
                            </div>
                        </li>
                    </ol>
                </nav>

                <ProductView product={product} />

                {/* Related Products */}
                <RelatedProducts currentProductId={product.id} category={product.category} />
            </div>
        </div>
    );
}
