import Link from "next/link";

const navigation = {
    shop: [
        { name: 'All Collection', href: '/products' },
        { name: 'Men\'s Essentials', href: '/products?category=Men\'s Essentials' },
        { name: 'Outerwear', href: '/products?category=Outerwear' },
        { name: 'New Arrivals', href: '/products?sort=newest' },
    ],
    support: [
        { name: 'Review Us', href: 'https://g.page/r/CVNTRJi5Ko1YEBM/review' },
        { name: 'Shipping Policy', href: '/shipping' },
        { name: 'Returns & Exchanges', href: '/returns' },
        { name: 'Contact Us', href: '/contact' },
    ],
    company: [
        { name: 'About MenzoHub', href: '#' },
        { name: 'Sustainability', href: '#' },
        { name: 'Terms of Service', href: '#' },
        { name: 'Privacy Policy', href: '#' },
    ],
    social: [
        {
            name: 'Instagram',
            href: 'https://www.instagram.com/menzohub.jbp_official/',
            icon: (props: any) => (
                <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
            ),
        },
        {
            name: 'X',
            href: '#',
            icon: (props: any) => (
                <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
                    <path d="M13.6823 10.6218L20.2391 3H18.6854L12.9921 9.61788L8.44486 3H3.2002L10.0765 13.0074L3.2002 21H4.75404L10.7663 14.0113L15.5685 21H20.8131L13.6819 10.6218H13.6823ZM11.5541 13.0956L10.8574 12.0991L5.31391 4.16971H7.70053L12.1742 10.5659L12.8709 11.5623L18.6861 19.8805H16.2995L11.5541 13.096V13.0956Z" />
                </svg>
            ),
        },
        {
            name: 'Facebook',
            href: '#',
            icon: (props: any) => (
                <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
            ),
        },
    ],
    location: [
        { name: 'ITI Chungi Naka, Katangi Road, Jabalpur(MP)', href: 'https://maps.app.goo.gl/VyKD2HLRB47f6fSK7' },
    ]
}

export default function Footer() {
    return (
        <footer className="bg-card border-t border-border" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">Footer</h2>

            {/* Newsletter Section */}
            <div className="mx-auto max-w-7xl px-6 pt-16 pb-12 lg:px-8 border-b border-border">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8 xl:col-span-1">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="relative h-12 w-28 md:h-16 md:w-36 overflow-hidden transition-transform group-hover:scale-105">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="/logo.png"
                                    alt="Menzo Hub Men's Wear"
                                    className="object-contain object-left w-full h-full"
                                />
                            </div>
                        </Link>
                        <p className="text-sm font-bold text-text-secondary uppercase tracking-widest leading-relaxed">
                            Premium essentials for the modern man. <br />
                            Crafted with precision, designed for style.
                        </p>
                        <div className="flex space-x-6">
                            {navigation.social.map((item) => (
                                <Link key={item.name} href={item.href} className="text-text-secondary hover:text-primary transition-colors">
                                    <span className="sr-only">{item.name}</span>
                                    <item.icon className="h-5 w-5" aria-hidden="true" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-text-secondary mb-6 italic">Shop</h3>
                                <ul role="list" className="space-y-4">
                                    {navigation.shop.map((item) => (
                                        <li key={item.name}>
                                            <Link href={item.href} className="text-[10px] font-bold uppercase tracking-widest text-text-secondary hover:text-foreground transition-colors">
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-12 md:mt-0">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-text-secondary mb-6 italic">Support</h3>
                                <ul role="list" className="space-y-4">
                                    {navigation.support.map((item) => (
                                        <li key={item.name}>
                                            <Link href={item.href} className="text-[10px] font-bold uppercase tracking-widest text-text-secondary hover:text-foreground transition-colors">
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-text-secondary mb-6 italic">Visit Us</h3>
                                <ul role="list" className="space-y-4">
                                    {navigation.location.map((item) => (
                                        <li key={item.name}>
                                            <Link href={item.href} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold uppercase tracking-widest text-text-secondary hover:text-foreground transition-colors leading-relaxed">
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-12 md:mt-0">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-text-secondary mb-6 italic">Newsletter</h3>
                                <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-6 leading-relaxed">
                                    Join the Menzo Club for exclusive <br /> early access and style tips.
                                </p>
                                <form className="flex flex-col sm:flex-row max-w-md gap-3">
                                    <label htmlFor="email-address" className="sr-only">Email address</label>
                                    <input
                                        id="email-address"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        className="min-w-0 flex-auto rounded-xl border-0 bg-card px-4 py-2.5 text-[10px] font-black uppercase tracking-widest text-foreground ring-1 ring-inset ring-zinc-800 focus:ring-2 focus:ring-primary outline-none"
                                        placeholder="YOUR EMAIL"
                                    />
                                    <button
                                        type="submit"
                                        className="flex-none rounded-xl bg-primary px-6 py-2.5 text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-red-900/20 hover:bg-red-700 transition-all italic"
                                    >
                                        Join
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-text-secondary italic">
                    &copy; {new Date().getFullYear()} MenzoHub Store. Built for Excellence.
                </p>
                <div className="flex items-center gap-6">
                    <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-text-secondary hover:text-foreground transition-colors italic">Privacy</Link>
                    <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-text-secondary hover:text-foreground transition-colors italic">Terms</Link>
                </div>
            </div>
        </footer>
    );
}
