import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    // Animate ONCE on mount
    const [visible, setVisible] = useState(false);
    
    // Form State
    const [status, setStatus] = useState('idle'); // idle, sending, success
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    useEffect(() => {
        const t = setTimeout(() => setVisible(true), 50);
        return () => clearTimeout(t);
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');
        // Simulate a network request
        setTimeout(() => {
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
            // Reset to idle after 5 seconds
            setTimeout(() => setStatus('idle'), 5000);
        }, 1500);
    };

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
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 40 }}
                    animate={visible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
                    className="bg-card p-12 border border-site shadow-sm rounded-lg relative overflow-hidden">
                    
                    {/* Success Overlay overlay mapping absolute to form contents */}
                    {status === 'success' && (
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-card z-10 flex flex-col items-center justify-center text-center p-8">
                            <motion.div 
                                initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.5 }}
                                className="w-16 h-16 rounded-full border-2 border-price flex items-center justify-center mb-6">
                                <span className="text-price text-2xl">✓</span>
                            </motion.div>
                            <h3 className="text-site font-serif text-2xl mb-2">Message Sent</h3>
                            <p className="text-muted text-sm leading-relaxed">Thank you for reaching out. Our team will get back to you shortly.</p>
                        </motion.div>
                    )}

                    <div className="space-y-8">
                        <div className="space-y-1">
                            <label className="text-[9px] uppercase tracking-[0.2em] text-muted">Full Name</label>
                            <input name="name" value={formData.name} onChange={handleChange} type="text" className="w-full border-b border-site bg-transparent py-3 focus:outline-none focus:border-accent transition-colors text-sm font-light text-site" required />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[9px] uppercase tracking-[0.2em] text-muted">Email Address</label>
                            <input name="email" value={formData.email} onChange={handleChange} type="email" className="w-full border-b border-site bg-transparent py-3 focus:outline-none focus:border-accent transition-colors text-sm font-light text-site" required />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[9px] uppercase tracking-[0.2em] text-muted">Message</label>
                            <textarea name="message" value={formData.message} onChange={handleChange} className="w-full border-b border-site bg-transparent py-3 focus:outline-none focus:border-accent transition-colors text-sm font-light text-site min-h-[120px] resize-none" required></textarea>
                        </div>
                        <motion.button
                            disabled={status === 'sending'}
                            whileHover={{ scale: status === 'sending' ? 1 : 1.02, backgroundColor: 'var(--accent)', color: '#fff' }}
                            whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}
                            type="submit"
                            className="w-full py-5 uppercase text-[10px] tracking-[0.3em] transition-all duration-300 rounded-md border-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{ background: 'var(--text)', color: 'var(--bg)' }}>
                            {status === 'sending' ? 'Sending...' : 'Send Message'}
                        </motion.button>
                    </div>
                </motion.form>
            </div>
        </div>
    );
};

export default Contact;
