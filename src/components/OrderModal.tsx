import { XMarkIcon } from "@heroicons/react/24/outline";

interface OrderModalProps {
    isOpen: boolean;
    onClose: () => void;
    order: any;
}

export default function OrderModal({ isOpen, onClose, order }: OrderModalProps) {
    if (!isOpen || !order) return null;

    const formattedDate = new Date(order.created_at).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-sm p-4 sm:p-6" onClick={onClose}>
            <div
                className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl dark:bg-card sm:p-10 border border-zinc-200 dark:border-border"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute right-6 top-6 rounded-full bg-zinc-100 p-2 text-text-secondary hover:bg-zinc-200 hover:text-zinc-900 transition-colors dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-text-secondary dark:hover:text-foreground"
                >
                    <XMarkIcon className="h-5 w-5" />
                </button>

                {/* Header */}
                <div className="mb-8 pr-12">
                    <h2 className="text-2xl font-black italic uppercase tracking-tight text-zinc-900 dark:text-foreground">
                        Order Details
                    </h2>
                    <p className="mt-1 flex items-center gap-2 text-xs font-bold text-text-secondary uppercase tracking-widest">
                        ID: <span className="text-zinc-900 dark:text-foreground/80">#{order.id.slice(0, 8).toUpperCase()}</span>
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 border-b border-zinc-200 dark:border-border pb-8">
                    {/* Status & Date */}
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary mb-2">Status</p>
                        <div className="flex items-center gap-3">
                            <span className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest italic border ${order.status === 'completed'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800'
                                : 'bg-zinc-50 text-zinc-600 border-zinc-200 dark:bg-zinc-800/50 dark:text-text-secondary dark:border-border'
                                }`}>
                                {order.status}
                            </span>
                            <span className="text-xs font-bold text-text-secondary uppercase tracking-tight">{formattedDate}</span>
                        </div>
                    </div>

                    {/* Shipping Address */}
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary mb-2">Shipping To</p>
                        <p className="text-sm font-bold text-zinc-900 dark:text-zinc-200 uppercase tracking-tight leading-relaxed">
                            {order.full_name}<br />
                            {order.address}<br />
                            {order.city}, {order.state} {order.postal_code}<br />
                            {order.phone}
                        </p>
                    </div>
                </div>

                {/* Order Items */}
                <div className="mb-8">
                    <h3 className="text-sm font-black italic uppercase tracking-widest text-zinc-900 dark:text-foreground mb-4">
                        Items Ordered
                    </h3>
                    <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
                        {order.order_items?.map((item: any, index: number) => (
                            <li key={index} className="flex py-4">
                                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border border-zinc-200 dark:border-border bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                                    <span className="text-xs font-bold text-text-secondary">IMG</span>
                                </div>
                                <div className="ml-4 flex flex-1 flex-col justify-center">
                                    <div className="flex justify-between font-bold text-sm text-zinc-900 dark:text-zinc-100 uppercase tracking-tight">
                                        <p>{item.name || item.product_name}</p>
                                        <p>₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                                    </div>
                                    <p className="mt-1 text-xs text-text-secondary uppercase tracking-widest font-bold">
                                        {item.color} | Size: {item.size} | Qty: {item.quantity}
                                    </p>
                                </div>
                            </li>
                        ))}
                        {(!order.order_items || order.order_items.length === 0) && (
                            <li className="py-4 text-center text-sm font-bold text-text-secondary italic">No items found for this order.</li>
                        )}
                    </ul>
                </div>

                {/* Summary */}
                <div className="border-t border-zinc-200 dark:border-border pt-6">
                    <div className="flex justify-between text-sm font-bold text-text-secondary dark:text-text-secondary uppercase tracking-tight mb-3">
                        <p>Subtotal</p>
                        <p>₹{order.subtotal?.toLocaleString('en-IN') || order.total_amount?.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-text-secondary dark:text-text-secondary uppercase tracking-tight mb-4">
                        <p>Shipping</p>
                        <p>{order.shipping === 0 ? 'Free' : `₹${order.shipping?.toLocaleString('en-IN')}`}</p>
                    </div>
                    <div className="flex justify-between items-end border-t border-zinc-200 dark:border-border pt-4">
                        <p className="text-base font-black italic uppercase tracking-widest text-zinc-900 dark:text-foreground">Total</p>
                        <p className="text-2xl font-black italic text-zinc-900 dark:text-foreground mt-1">
                            ₹{order.total_amount?.toLocaleString('en-IN')}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
