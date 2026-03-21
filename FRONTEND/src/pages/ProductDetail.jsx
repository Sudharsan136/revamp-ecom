import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [added, setAdded] = useState(false);

    // Fires content entrance once after product is loaded
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/products/${id}`)
            .then(res => { setProduct(res.data); setLoading(false); })
            .catch(err => { console.error('Error fetching product', err); setLoading(false); });
    }, [id]);

    // Trigger entrance animation ONCE after the product data arrives
    useEffect(() => {
        if (!loading && product) {
            const t = setTimeout(() => setVisible(true), 30);
            return () => clearTimeout(t);
        }
    }, [loading, product]); // runs when product finishes loading

    const handleAddToCart = () => {
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    if (loading) return (
        <div className="bg-site min-h-screen flex justify-center items-center">
            <div className="w-10 h-10 border-4 border-border border-t-text rounded-full animate-[spin_1s_cubic-bezier(0.55,0.085,0.68,0.53)_infinite]" />
        </div>
    );

    if (!product) return (
        <div className="bg-site min-h-screen flex flex-col items-center justify-center text-center px-6">
            <p className="text-muted text-lg mb-4">Product not found.</p>
            <button onClick={() => navigate('/products')} className="text-accent underline font-mono">Back to Shop</button>
        </div>
    );

    return (
        <div className="bg-site min-h-screen text-site transition-colors duration-300 relative overflow-hidden">
            <div className="mesh-bg fixed" />
            <div className="max-w-[1400px] mx-auto px-6 pt-32 pb-24 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-24 items-start">

                    {/* Image — slides in from left */}
                    <motion.div
                        initial={{ opacity: 0, x: -40, rotateY: 10 }}
                        animate={visible ? { opacity: 1, x: 0, rotateY: 0 } : {}}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full max-w-xl mx-auto aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/20 dark:border-white/10 bg-black/5"
                    >
                        <motion.img
                            initial={{ scale: 1.1 }}
                            animate={visible ? { scale: 1 } : {}}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            src={product.imageUrl} alt={product.name} 
                            className="w-full h-full object-cover mix-blend-overlay dark:mix-blend-normal opacity-95 transition-transform duration-700 hover:scale-105" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                    </motion.div>

                    {/* Info — slides in from right */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={visible ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="flex flex-col justify-center max-w-lg mx-auto lg:mx-0 py-10"
                    >
                        <p className="text-accent uppercase tracking-[0.4em] text-[10px] font-semibold mb-4">{product.category}</p>
                        <h1 className="font-serif text-site tracking-tight mb-4 leading-[1.05]" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
                            {product.name}
                        </h1>
                        <p className="text-price font-mono font-medium text-2xl mb-10">${product.price}</p>

                        <div className="mb-12">
                            <p className="text-muted uppercase tracking-[0.3em] text-[9px] mb-3 font-semibold">Description</p>
                            <p className="text-site/80 leading-relaxed font-light text-sm md:text-base">
                                {product.description || 'Crafted with precision and fine materials, this piece embodies our commitment to timeless quality.'}
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <motion.button
                                whileTap={{ scale: 0.96 }}
                                onClick={handleAddToCart}
                                className={`flex-1 py-4 px-6 rounded-full border text-[10px] uppercase tracking-[0.3em] font-medium transition-all duration-300 ${added ? 'bg-price border-price text-white' : 'bg-transparent border-site text-site hover:border-text hover:bg-black/5'}`}
                            >
                                {added ? '✓ Added to Cart' : '+ Add to Cart'}
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.02 }} 
                                whileTap={{ scale: 0.96 }}
                                onClick={() => { addToCart(product); navigate('/cart'); }}
                                className="flex-1 py-4 px-6 rounded-full bg-text text-bg border border-text text-[10px] uppercase tracking-[0.3em] font-medium transition-all duration-300 hover:bg-transparent hover:text-text"
                            >
                                Buy It Now
                            </motion.button>
                        </div>

                        <p className="mt-10 text-muted text-[9px] uppercase tracking-[0.3em] text-center lg:text-left">
                            🚚 Complimentary Insured Shipping &amp; Returns
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
