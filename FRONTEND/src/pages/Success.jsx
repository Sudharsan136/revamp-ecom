import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

const Success = () => {
    const navigate = useNavigate();
    const { clearCart } = useCart();
    useEffect(() => { clearCart(); }, [clearCart]);

    return (
        <div className="bg-site min-h-screen flex flex-col items-center justify-center text-center px-6 text-site transition-colors duration-300">
            <div className="max-w-[480px]">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', bounce: 0.5, delay: 0.1 }}
                    className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-8 text-[2rem]"
                >✅</motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                    className="text-accent uppercase tracking-[0.4em] text-[10px] font-semibold mb-4"
                >Order Confirmed</motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                    className="text-site font-serif mb-5 leading-snug"
                    style={{ fontSize: 'clamp(2rem, 5vw, 2.8rem)' }}
                >Thank You for Your Purchase!</motion.h1>

                <motion.p
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                    className="text-muted font-light leading-relaxed mb-10 text-[15px]"
                >Your order has been received and is being prepared. A confirmation will be sent to your registered email address.</motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                    className="flex gap-3 justify-center flex-wrap"
                >
                    <motion.button
                        whileHover={{ backgroundColor: 'var(--accent)', color: '#fff' }} whileTap={{ scale: 0.97 }}
                        onClick={() => navigate('/products')}
                        className="px-9 py-3.5 border-none uppercase tracking-[0.25em] text-[10px] cursor-pointer transition-colors rounded"
                        style={{ background: 'var(--text)', color: 'var(--bg)' }}
                    >Continue Shopping</motion.button>
                    <motion.button
                        whileHover={{ borderColor: 'var(--accent)', color: 'var(--accent)' }} whileTap={{ scale: 0.97 }}
                        onClick={() => navigate('/')}
                        className="px-9 py-3.5 bg-transparent border border-site text-site uppercase tracking-[0.25em] text-[10px] cursor-pointer transition-colors rounded"
                    >Go Home</motion.button>
                </motion.div>
            </div>
        </div>
    );
};

export default Success;
