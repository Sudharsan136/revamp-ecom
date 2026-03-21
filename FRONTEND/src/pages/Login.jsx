import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Login = () => {
    const { loginWithGoogle } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';

    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const t = setTimeout(() => setVisible(true), 50);
        return () => clearTimeout(t);
    }, []);

    const handleLogin = async () => {
        try { await loginWithGoogle(); navigate(from, { replace: true }); }
        catch (err) { console.error('Login failed', err); }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-site px-6 transition-colors duration-300">
            <div className="max-w-md w-full text-center">
                <motion.span
                    initial={{ opacity: 0, y: -20 }}
                    animate={visible ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    className="uppercase tracking-[0.4em] text-[10px] text-muted block mb-6 font-medium"
                >Authentication</motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={visible ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="text-site text-4xl font-serif mb-12"
                >Sign In to Your Account</motion.h1>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={visible ? { opacity: 1, scale: 1, y: 0 } : {}}
                    transition={{ delay: 0.4, type: 'spring', bounce: 0.3 }}
                    className="p-12 border border-site bg-card shadow-sm rounded-xl"
                >
                    <p className="text-sm text-muted font-light mb-10 leading-relaxed">
                        Please sign in with your Google account to access our collections and personalized services.
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.02, backgroundColor: 'var(--accent)', color: '#fff' }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleLogin}
                        className="w-full py-4 text-bg uppercase text-[9px] tracking-[0.3em] transition-all duration-300 flex items-center justify-center gap-3 rounded-lg border-none cursor-pointer font-medium"
                        style={{ background: 'var(--text)', color: 'var(--bg)' }}
                    >
                        <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                        Sign in with Google
                    </motion.button>
                </motion.div>

                <motion.button
                    initial={{ opacity: 0 }}
                    animate={visible ? { opacity: 1 } : {}}
                    transition={{ delay: 0.7 }}
                    onClick={() => navigate('/')}
                    className="mt-8 text-muted text-[9px] uppercase tracking-widest hover:text-accent transition-colors bg-transparent border-none cursor-pointer"
                >Return to Guest View</motion.button>
            </div>
        </div>
    );
};

export default Login;
