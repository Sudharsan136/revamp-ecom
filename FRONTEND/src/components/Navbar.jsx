import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useDarkMode } from '../context/DarkModeContext';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Icons ─── */
const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="4" x2="20" y1="6"  y2="6" /><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="18" y2="18" />
    </svg>
);
const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
);
const CartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
    </svg>
);
const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
);
const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
    </svg>
);

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartCount } = useCart();
    const { isDark, toggleDark } = useDarkMode();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = async () => { await logout(); navigate('/login'); };
    const close = () => setMenuOpen(false);

    const linkCls = "text-site uppercase tracking-[0.25em] text-[10px] font-medium no-underline transition-colors duration-200 hover:text-accent";
    const mobileLinkCls = `${linkCls} block py-4 w-full text-center border-b border-site text-[12px]`;

    return (
        <motion.nav 
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 md:top-6 inset-x-0 z-50 px-4 md:px-8 flex justify-center w-full pointer-events-none"
        >
            <div className="pointer-events-auto flex flex-col w-full max-w-[1240px]">
                <div className="w-full flex items-center justify-between h-[64px] md:h-[72px] px-6 rounded-2xl md:rounded-full bg-white/70 dark:bg-black/40 backdrop-blur-2xl border border-white/20 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all duration-300">
                    
                    {/* Desktop left links */}
                    <div className="hidden md:flex gap-8 flex-1">
                        <Link to="/" className={linkCls}>Collection</Link>
                        <Link to="/products" className={linkCls}>Shop All</Link>
                    </div>

                    {/* Mobile hamburger */}
                    <div className="md:hidden flex-1">
                        <button onClick={() => setMenuOpen(o => !o)} className="p-2 text-site bg-transparent border-none cursor-pointer hover:scale-105 transition-transform" aria-label="Toggle menu">
                            {menuOpen ? <XIcon /> : <MenuIcon />}
                        </button>
                    </div>

                    {/* Brand */}
                    <Link to="/" onClick={close}
                        className="font-serif font-medium text-[1.4rem] tracking-[0.2em] uppercase no-underline text-site flex-none transition-transform hover:scale-105 duration-300">
                        LUXURY
                    </Link>

                    {/* Right area */}
                    <div className="flex gap-4 md:gap-6 flex-1 justify-end items-center">

                        {/* Desktop right links */}
                        <div className="hidden md:flex gap-7 items-center">
                            <Link to="/contact" className={linkCls}>Contact</Link>
                            {user?.isAdmin && (
                                <Link to="/admin" className="text-accent uppercase tracking-[0.25em] text-[10px] font-semibold no-underline">Admin</Link>
                            )}
                            {user ? (
                                <button onClick={handleLogout} className={`${linkCls} bg-transparent border-none cursor-pointer`}>Sign Out</button>
                            ) : (
                                <Link to="/login" className={linkCls}>Sign In</Link>
                            )}
                        </div>

                        {/* Dark mode toggle */}
                        <motion.button
                            onClick={toggleDark}
                            whileTap={{ scale: 0.85, rotate: 45 }}
                            className="p-2 rounded-full bg-white/50 dark:bg-white/10 border border-white/20 text-site hover:bg-accent hover:text-white transition-colors duration-300"
                            aria-label="Toggle dark mode"
                        >
                            {isDark ? <SunIcon /> : <MoonIcon />}
                        </motion.button>

                        {/* Cart */}
                        <Link to="/cart" onClick={close} className="relative flex items-center justify-center w-10 h-10 rounded-full bg-text text-bg hover:scale-105 transition-transform duration-300 shadow-md">
                            <CartIcon />
                            <AnimatePresence>
                                {cartCount > 0 && (
                                    <motion.span 
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        exit={{ scale: 0 }}
                                        className="absolute -top-1 -right-1 bg-accent text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold border border-bg shadow-sm"
                                    >
                                        {cartCount}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </Link>
                    </div>
                </div>

                {/* Mobile menu */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            key="mobile-menu"
                            initial={{ height: 0, opacity: 0, y: -10 }}
                            animate={{ height: 'auto', opacity: 1, y: 0 }}
                            exit={{ height: 0, opacity: 0, y: -10 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="md:hidden mt-3 rounded-2xl overflow-hidden bg-white/80 dark:bg-black/60 border border-white/20 dark:border-white/10 backdrop-blur-3xl shadow-xl z-40 pointer-events-auto"
                        >
                            <div className="flex flex-col px-6 py-2">
                                <Link to="/"         className={mobileLinkCls} onClick={close}>Collection</Link>
                                <Link to="/products" className={mobileLinkCls} onClick={close}>Shop All</Link>
                                <Link to="/contact"  className={mobileLinkCls} onClick={close}>Contact</Link>
                                {user?.isAdmin && (
                                    <Link to="/admin" className={`${mobileLinkCls} text-accent font-semibold`} onClick={close}>Admin Panel</Link>
                                )}
                                {user ? (
                                    <button onClick={() => { handleLogout(); close(); }} className={`${mobileLinkCls} bg-transparent border-b-0 py-4 text-site`}>Sign Out</button>
                                ) : (
                                    <Link to="/login" className={`${mobileLinkCls} border-b-0 py-4`} onClick={close}>Sign In</Link>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.nav>
    );
};

export default Navbar;
