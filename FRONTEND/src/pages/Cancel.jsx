import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Cancel = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center bg-site px-6 text-center text-site transition-colors duration-300">
            <div className="max-w-md">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.5 }}
                    className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-8 text-[2rem]">
                    ❌
                </motion.div>
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                    className="uppercase tracking-[0.4em] text-[10px] text-muted block mb-6 font-medium">
                    Transaction Cancelled
                </motion.span>
                <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                    className="text-site text-4xl md:text-5xl font-serif mb-8">
                    Payment Not Completed
                </motion.h1>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}
                    className="text-muted font-light leading-relaxed mb-12">
                    The transaction was not finalized. No charges were made. If you encountered an issue, our support team is available to assist you.
                </motion.p>
                <div className="space-y-4">
                    <motion.button whileHover={{ backgroundColor: 'var(--accent)', color: '#fff' }} whileTap={{ scale: 0.97 }}
                        onClick={() => navigate('/cart')}
                        className="w-full px-12 py-5 uppercase text-[10px] tracking-widest transition-colors duration-300 border-none cursor-pointer rounded"
                        style={{ background: 'var(--text)', color: 'var(--bg)' }}>
                        Return to Cart
                    </motion.button>
                    <button onClick={() => navigate('/')}
                        className="w-full text-muted text-[9px] uppercase tracking-widest hover:text-accent transition-colors bg-transparent border-none cursor-pointer py-2">
                        Back to Home
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cancel;

