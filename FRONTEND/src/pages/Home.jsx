import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.12 } }
};
const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
};

const Home = () => {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [featured, setFeatured] = useState([]);
    const [loading, setLoading]   = useState(true);
    const [addedId, setAddedId]   = useState(null);
    const [heroVisible, setHeroVisible] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setHeroVisible(true), 50);
        return () => clearTimeout(t);
    }, []);

    useEffect(() => {
        axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/products`)
            .then(res => {
                const data = res.data?.products ?? res.data;
                setFeatured(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const handleAddToCart = (item) => {
        addToCart(item);
        setAddedId(item._id);
        setTimeout(() => setAddedId(null), 1500);
    };

    return (
        <div className="bg-site min-h-screen text-site transition-colors duration-300 relative overflow-hidden">
            <div className="mesh-bg fixed" />

            {/* ─── HERO ─── */}
            <section className="relative min-h-[100vh] flex flex-col md:flex-row items-center justify-center px-6 pt-32 pb-16 gap-12 xl:gap-24 max-w-[1400px] mx-auto z-10">
                <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left max-w-2xl">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={heroVisible ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="uppercase tracking-[0.4em] text-[10px] text-accent font-semibold mb-6"
                    >
                        Next-Generation Elegance
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={heroVisible ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="font-serif leading-[1.05] tracking-tight mb-8 text-site"
                        style={{ fontSize: 'clamp(3.5rem, 8vw, 7.5rem)' }}
                    >
                        Ethereal <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-alt to-accent font-light italic pr-4">
                            Symphony
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={heroVisible ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="text-muted font-light text-sm md:text-base max-w-md mb-10 leading-relaxed"
                    >
                        Discover a curated selection of transcendent fashion designed for those who appreciate the delicate balance of structure and void.
                    </motion.p>

                    <motion.button
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={heroVisible ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/products')}
                        className="btn-primary shadow-[0_10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_40px_rgba(255,255,255,0.05)]"
                    >
                        Explore Collection
                    </motion.button>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 40, rotate: 2 }}
                    animate={heroVisible ? { opacity: 1, x: 0, rotate: 0 } : {}}
                    transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-1 w-full max-w-[500px] md:max-w-none relative perspective-1000"
                >
                    <motion.div 
                        whileHover={{ rotateY: -5, rotateX: 5, scale: 1.02 }}
                        transition={{ duration: 0.4 }}
                        className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border border-white/40 dark:border-white/10 bg-black/5"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2600"
                            alt="Hero Fashion"
                            className="w-full h-full object-cover mix-blend-overlay dark:mix-blend-normal opacity-90 transition-transform duration-700 hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent pointer-events-none" />
                    </motion.div>
                    
                    {/* Floating badge */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={heroVisible ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 1.2, duration: 0.6, type: 'spring' }}
                        className="absolute -bottom-6 -left-6 md:-left-12 bg-card/80 backdrop-blur-xl border border-border p-5 rounded-2xl shadow-xl z-20"
                    >
                        <p className="text-[10px] uppercase tracking-widest text-muted mb-1">Latest Drop</p>
                        <p className="font-serif text-lg text-site">Spring / Summer 26</p>
                    </motion.div>
                </motion.div>
            </section>

            {/* ─── FEATURED COLLECTION ─── */}
            <section className="max-w-[1400px] mx-auto px-6 py-24 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-accent uppercase tracking-[0.4em] text-[9px] font-semibold">Featured</p>
                        <h2 className="text-site font-serif text-[2.5rem] mt-2 tracking-tight">Curated Selection</h2>
                    </motion.div>

                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        whileHover={{ x: 5 }}
                        onClick={() => navigate('/products')}
                        className="text-muted hover:text-site uppercase tracking-[0.3em] text-[10px] bg-transparent border-none cursor-pointer font-semibold transition-colors"
                    >
                        View Collection →
                    </motion.button>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div style={{ width: 40, height: 40, border: '3px solid var(--border)', borderTop: '3px solid var(--text)', borderRadius: '50%', animation: 'spin 1s cubic-bezier(0.55, 0.085, 0.68, 0.53) infinite' }} />
                    </div>
                ) : featured.length === 0 ? (
                    <p className="text-center text-muted uppercase tracking-[0.3em] py-20 text-[12px]">No products yet — add from Admin panel</p>
                ) : (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.05 }}
                        className="grid gap-8"
                        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}
                    >
                        {featured.map((item) => (
                            <motion.div
                                key={item._id}
                                variants={itemVariants}
                                whileHover={{ y: -12, scale: 1.01 }}
                                className="product-card group cursor-pointer"
                                onClick={() => navigate(`/products/${item._id}`)}
                            >
                                <div className="overflow-hidden h-[340px] relative bg-black/5">
                                    <motion.img
                                        src={item.imageUrl} alt={item.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    {/* Glassmorphic Add to Cart overlay */}
                                    <div className="absolute inset-x-4 bottom-4 translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-[0.16,1,0.3,1]">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleAddToCart(item); }}
                                            className="w-full py-3 bg-white/90 dark:bg-black/80 backdrop-blur-md rounded-xl text-xs uppercase tracking-widest font-semibold border border-white/20 dark:border-white/10 text-black dark:text-white shadow-lg hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                                        >
                                            {addedId === item._id ? '✓ Added' : '+ Add to Cart'}
                                        </button>
                                    </div>
                                </div>

                                <div className="p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-2">
                                            <p className="text-accent text-[9px] uppercase tracking-[0.25em] font-semibold">{item.category}</p>
                                            <p className="text-site font-mono font-medium text-[1rem]">${item.price}</p>
                                        </div>
                                        <h3 className="text-site font-serif text-[1.25rem] leading-snug">{item.name}</h3>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </section>

            {/* ─── BRAND VALUES STRIP ─── */}
            <section className="border-t border-site py-16">
                <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                    {[
                        { icon: '✦', title: 'Curated Quality', desc: 'Every piece is hand-selected for excellence' },
                        { icon: '◈', title: 'Free Worldwide Shipping', desc: 'On all orders, always — no exceptions' },
                        { icon: '⬛', title: 'Exclusive Pieces', desc: 'Limited collections, timeless design' },
                    ].map((v, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                        >
                            <p className="text-accent text-2xl mb-3">{v.icon}</p>
                            <h3 className="text-site font-serif text-[1rem] mb-2">{v.title}</h3>
                            <p className="text-muted text-sm font-light">{v.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
