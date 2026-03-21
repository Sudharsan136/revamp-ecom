import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const containerVariants = {
    hidden: { opacity: 0 },
    show:   { opacity: 1, transition: { staggerChildren: 0.08 } }
};
const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } }
};

const PRICE_FILTERS = [
    { label: 'All Prices', min: 0,   max: Infinity },
    { label: 'Under $50',  min: 0,   max: 50 },
    { label: '$50 – $200', min: 50,  max: 200 },
    { label: '$200+',      min: 200, max: Infinity },
];

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading]   = useState(true);
    const [addedId, setAddedId]   = useState(null);
    const [search, setSearch]     = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const [activePriceIdx, setActivePriceIdx] = useState(0);
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const [loaded, setLoaded] = useState(false);
    useEffect(() => {
        const t = setTimeout(() => setLoaded(true), 50);
        return () => clearTimeout(t);
    }, []);

    useEffect(() => {
        axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/products`)
            .then(res => {
                const data = res.data?.products ?? res.data;
                setProducts(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const handleAddToCart = (product) => {
        addToCart(product);
        setAddedId(product._id);
        setTimeout(() => setAddedId(null), 1500);
    };

    // ── Derived data ──
    const categories = useMemo(() => ['All', ...new Set(products.map(p => p.category).filter(Boolean))], [products]);

    const filtered = useMemo(() => {
        const { min, max } = PRICE_FILTERS[activePriceIdx];
        return products.filter(p => {
            const matchCat   = activeCategory === 'All' || p.category === activeCategory;
            const matchPrice = p.price >= min && p.price < max;
            const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                                (p.category || '').toLowerCase().includes(search.toLowerCase());
            return matchCat && matchPrice && matchSearch;
        });
    }, [products, activeCategory, activePriceIdx, search]);

    return (
        <div className="bg-site min-h-screen text-site transition-colors duration-300 relative overflow-hidden">
            <div className="mesh-bg fixed" />
            <div className="max-w-[1400px] mx-auto px-6 pt-32 pb-24 relative z-10">

                {/* ─── Header ─── */}
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={loaded ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.1 }}
                        className="text-accent uppercase tracking-[0.4em] text-[10px] font-semibold mb-4"
                    >
                        Our Store
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={loaded ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2 }}
                        className="text-site font-serif tracking-tight"
                        style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)' }}
                    >
                        Full Collection
                    </motion.h1>
                </div>

                {/* ─── Search bar ─── */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={loaded ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 }}
                    className="relative max-w-xl mx-auto mb-10"
                >
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full py-4 pl-6 pr-14 rounded-full border border-white/20 dark:border-white/10 bg-white/70 dark:bg-black/40 backdrop-blur-xl text-site placeholder:text-muted focus:outline-none focus:border-text transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.05)] text-sm"
                    />
                    <span className="absolute right-6 top-1/2 -translate-y-1/2 text-muted text-lg">⌕</span>
                </motion.div>

                {/* ─── Category chips ─── */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={loaded ? { opacity: 1 } : {}}
                    transition={{ delay: 0.4 }}
                    className="flex flex-wrap gap-2 justify-center mb-5"
                >
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-1.5 rounded-full border text-[10px] uppercase tracking-widest font-medium transition-all duration-200 cursor-pointer ${
                                activeCategory === cat
                                    ? 'bg-accent border-accent text-white'
                                    : 'bg-transparent border-site text-site hover:border-accent hover:text-accent'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* ─── Price filters ─── */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={loaded ? { opacity: 1 } : {}}
                    transition={{ delay: 0.45 }}
                    className="flex flex-wrap gap-2 justify-center mb-12"
                >
                    {PRICE_FILTERS.map((f, i) => (
                        <button
                            key={i}
                            onClick={() => setActivePriceIdx(i)}
                            className={`px-4 py-1.5 rounded-full border text-[10px] uppercase tracking-widest font-medium transition-all duration-200 cursor-pointer ${
                                activePriceIdx === i
                                    ? 'bg-card border-accent text-accent'
                                    : 'bg-transparent border-site text-muted hover:text-site'
                            }`}
                        >
                            {f.label}
                        </button>
                    ))}
                </motion.div>

                {/* ─── Product grid ─── */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div style={{ width: 40, height: 40, border: '3px solid var(--border)', borderTop: '3px solid var(--text)', borderRadius: '50%', animation: 'spin 1s cubic-bezier(0.55, 0.085, 0.68, 0.53) infinite' }} />
                    </div>
                ) : filtered.length === 0 ? (
                    <motion.p
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="text-center text-muted py-20 text-sm italic"
                    >
                        No products match your filters.
                    </motion.p>
                ) : (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="show"
                        className="grid gap-8"
                        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}
                    >
                        <AnimatePresence>
                            {filtered.map(product => (
                                <motion.div
                                    key={product._id}
                                    variants={itemVariants}
                                    layout
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    whileHover={{ y: -12, scale: 1.01 }}
                                    className="product-card group cursor-pointer"
                                    onClick={() => navigate(`/products/${product._id}`)}
                                >
                                    <div className="overflow-hidden h-[340px] relative bg-black/5">
                                        <motion.img
                                            src={product.imageUrl} alt={product.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-x-4 bottom-4 translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-[0.16,1,0.3,1]">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                                                className="w-full py-3 bg-white/90 dark:bg-black/80 backdrop-blur-md rounded-xl text-xs uppercase tracking-widest font-semibold border border-white/20 dark:border-white/10 text-black dark:text-white shadow-lg hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                                            >
                                                {addedId === product._id ? '✓ Added' : '+ Add to Cart'}
                                            </button>
                                        </div>
                                    </div>

                                    <div className="p-6 flex-1 flex flex-col justify-between">
                                        <div>
                                            <div className="flex justify-between items-start mb-2">
                                                <p className="text-accent text-[9px] uppercase tracking-[0.25em] font-semibold">{product.category}</p>
                                                <p className="text-site font-mono font-medium text-[1rem]">${product.price}</p>
                                            </div>
                                            <h3 className="text-site font-serif text-[1.25rem] leading-snug">{product.name}</h3>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}

                {/* Results count */}
                {!loading && products.length > 0 && (
                    <p className="text-center text-muted text-[10px] uppercase tracking-widest mt-10">
                        Showing {filtered.length} of {products.length} products
                    </p>
                )}
            </div>
        </div>
    );
};

export default Products;
