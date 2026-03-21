import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    // Animate ONCE on mount
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const t = setTimeout(() => setVisible(true), 50);
        return () => clearTimeout(t);
    }, []);

    return (
        <div className="max-w-4xl mx-auto px-6 py-24 min-h-screen bg-site text-site transition-colors duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">

                {/* Left — info block */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={visible ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.7, ease: 'easeOut' }}>
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={visible ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2 }}
                        className="uppercase tracking-[0.4em] text-[10px] text-muted block mb-4">
                        Contact Us
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={visible ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-serif text-site mb-8 leading-tight">
                        Get in Touch <br /> With Us
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={visible ? { opacity: 1 } : {}}
                        transition={{ delay: 0.5 }}
                        className="text-muted font-light leading-relaxed mb-12">
                        Our team is available for any questions, order updates, and customer support.
                    </motion.p>

                    <div className="space-y-6">
                        <motion.div initial={{ opacity: 0, x: -10 }} animate={visible ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.6 }}>
                            <p className="uppercase tracking-widest text-[8px] text-muted mb-1">Email</p>
                            <p className="text-sm text-site">sudharsanfs@gmail.com</p>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, x: -10 }} animate={visible ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.7 }}>
                            <p className="uppercase tracking-widest text-[8px] text-muted mb-1">Location</p>
                            <p className="text-sm text-site">Chennai, India</p>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Right — form */}
                <motion.form
                    initial={{ opacity: 0, y: 40 }}
                    animate={visible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
                    className="bg-card p-12 border border-site shadow-sm space-y-8 rounded-lg">
                    <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-[0.2em] text-muted">Full Name</label>
                        <input type="text" className="w-full border-b border-site bg-transparent py-3 focus:outline-none focus:border-accent transition-colors text-sm font-light text-site" required />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-[0.2em] text-muted">Email Address</label>
                        <input type="email" className="w-full border-b border-site bg-transparent py-3 focus:outline-none focus:border-accent transition-colors text-sm font-light text-site" required />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-[0.2em] text-muted">Message</label>
                        <textarea className="w-full border-b border-site bg-transparent py-3 focus:outline-none focus:border-accent transition-colors text-sm font-light text-site min-h-[120px] resize-none" required></textarea>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02, backgroundColor: 'var(--accent)', color: '#fff' }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full py-5 uppercase text-[10px] tracking-[0.3em] transition-all duration-300 rounded-md border-none cursor-pointer"
                        style={{ background: 'var(--text)', color: 'var(--bg)' }}>
                        Send Message
                    </motion.button>
                </motion.form>
            </div>
        </div>
    );
};

export default Contact;
