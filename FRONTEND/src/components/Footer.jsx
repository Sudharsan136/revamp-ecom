import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer className="bg-card text-site py-24 px-6 border-t border-border overflow-hidden transition-colors duration-300">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}
                        className="md:col-span-1">
                        <Link to="/" className="text-xl font-serif tracking-[0.3em] uppercase text-text block mb-6 outline-none hover:text-accent transition-colors">
                            LUXURY
                        </Link>
                        <p className="text-sm font-light leading-relaxed max-w-xs text-muted">
                            A curated selection of transcendent fashion designed for those who appreciate the delicate balance of structure and void.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <h4 className="text-xs uppercase tracking-widest text-text mb-6 font-semibold">Collections</h4>
                        <ul className="space-y-4 text-sm font-light text-muted bg-transparent">
                            <li><Link to="/products" className="hover:text-site hover:pl-2 transition-all duration-300 inline-block">Spring / Summer</Link></li>
                            <li><Link to="/products" className="hover:text-site hover:pl-2 transition-all duration-300 inline-block">Essentials</Link></li>
                            <li><Link to="/products" className="hover:text-site hover:pl-2 transition-all duration-300 inline-block">Accessories</Link></li>
                            <li><Link to="/products" className="hover:text-site hover:pl-2 transition-all duration-300 inline-block">Archive</Link></li>
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h4 className="text-xs uppercase tracking-widest text-text mb-6 font-semibold">Company</h4>
                        <ul className="space-y-4 text-sm font-light text-muted">
                            <li><Link to="/contact" className="hover:text-site hover:pl-2 transition-all duration-300 inline-block">Contact Us</Link></li>
                            <li><Link to="/" className="hover:text-site hover:pl-2 transition-all duration-300 inline-block">Our Story</Link></li>
                            <li><Link to="/" className="hover:text-site hover:pl-2 transition-all duration-300 inline-block">Sustainability</Link></li>
                            <li><Link to="/" className="hover:text-site hover:pl-2 transition-all duration-300 inline-block">Bespoke Services</Link></li>
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <h4 className="text-xs uppercase tracking-widest text-text mb-6 font-semibold">Follow</h4>
                        <ul className="space-y-4 text-sm font-light text-muted">
                            <li><a href="#" className="hover:text-site hover:pl-2 transition-all duration-300 inline-block">Instagram</a></li>
                            <li><a href="#" className="hover:text-site hover:pl-2 transition-all duration-300 inline-block">Pinterest</a></li>
                            <li><a href="#" className="hover:text-site hover:pl-2 transition-all duration-300 inline-block">Vogue Runway</a></li>
                        </ul>
                    </motion.div>
                </div>

                <motion.div 
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.5 }}
                    className="pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[10px] uppercase tracking-widest text-muted">© 2026 Ethereal Luxury. All rights reserved.</p>
                    <div className="flex gap-8 text-[10px] uppercase tracking-widest text-muted">
                        <a href="#" className="hover:text-site transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-site transition-colors">Terms of Service</a>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;
