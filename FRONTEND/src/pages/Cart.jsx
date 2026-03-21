import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const [paying, setPaying] = useState(false);
    const [paid, setPaid] = useState(false);
    const [tab, setTab] = useState('card');
    const [form, setForm] = useState({ name: '', card: '', expiry: '', cvv: '', upi: '' });

    const formatCard   = v => v.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim().slice(0,19);
    const formatExpiry = v => v.replace(/\D/g,'').replace(/^(\d{2})(\d)/,'$1/$2').slice(0,5);

    const handlePay = e => {
        e.preventDefault();
        setPaying(true);
        setTimeout(() => {
            setPaid(true);
            setTimeout(() => { clearCart(); navigate('/success'); }, 1500);
        }, 2000);
    };

    if (cartItems.length === 0) return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="bg-site min-h-screen flex flex-col items-center justify-center text-center px-6 transition-colors duration-300"
        >
            <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
                className="text-accent uppercase tracking-[0.5em] text-[10px] font-semibold mb-4"
            >Review Your Selection</motion.p>
            <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
                className="text-site font-serif text-[2.5rem] mb-4"
            >Your Cart is Empty</motion.h1>
            <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
                className="text-muted mb-10"
            >You haven't added any pieces yet.</motion.p>
            <motion.button initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.5 }}
                onClick={() => navigate('/products')}
                whileHover={{ backgroundColor: 'var(--accent)', color: '#fff' }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
            >Explore Collection</motion.button>
        </motion.div>
    );

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="bg-site min-h-screen text-site px-6 py-20 transition-colors duration-300"
        >
            <div className="max-w-[1100px] mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.p initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                        className="text-accent uppercase tracking-[0.5em] text-[10px] font-semibold mb-3"
                    >Review Your Selection</motion.p>
                    <motion.h1 initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
                        className="text-site font-serif text-[2.5rem]"
                    >Shopping Cart</motion.h1>
                    <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 0.5 }}
                        className="mx-auto mt-4 accent-bar-center w-16"
                        style={{ transformOrigin: 'center' }}
                    />
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10">
                    {/* Cart items */}
                    <div className="flex flex-col gap-4">
                        <AnimatePresence>
                            {cartItems.map((item, i) => (
                                <motion.div
                                    key={item._id}
                                    layout
                                    initial={{ opacity: 0, x: -50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 50, scale: 0.9 }}
                                    transition={{ duration: 0.4, delay: i * 0.08 }}
                                    className="flex gap-5 p-5 bg-card border border-site rounded-lg shadow-sm"
                                >
                                    <img src={item.imageUrl} alt={item.name}
                                        className="w-[90px] h-[110px] object-cover rounded shrink-0" />
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div className="flex justify-between">
                                            <div>
                                                <h3 className="text-site font-serif text-[1rem] mb-1">{item.name}</h3>
                                                <p className="text-accent text-[8px] uppercase tracking-[0.3em] font-semibold">{item.category}</p>
                                            </div>
                                            <motion.button
                                                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                                                onClick={() => removeFromCart(item._id)}
                                                className="bg-transparent border-none text-red-400 hover:text-red-600 cursor-pointer text-[10px] uppercase tracking-wider transition-colors"
                                            >Remove</motion.button>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center gap-3">
                                                <motion.button whileTap={{ scale: 0.9 }}
                                                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                                    className="w-7 h-7 border border-site bg-transparent text-site cursor-pointer rounded"
                                                >−</motion.button>
                                                <span className="text-site">{item.quantity}</span>
                                                <motion.button whileTap={{ scale: 0.9 }}
                                                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                                    className="w-7 h-7 border border-site bg-transparent text-site cursor-pointer rounded"
                                                >+</motion.button>
                                            </div>
                                            <p className="text-price font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        <motion.button
                            whileHover={{ x: 4 }}
                            onClick={clearCart}
                            className="self-start bg-transparent border-none text-red-400 hover:text-red-600 cursor-pointer text-[9px] uppercase tracking-[0.3em] mt-2 transition-colors"
                        >Clear All Items</motion.button>
                    </div>

                    {/* Order summary */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.5 }}
                        className="bg-card border border-site rounded-lg p-8 shadow-md sticky top-[90px] self-start"
                    >
                        <h2 className="text-site font-serif text-[1.1rem] mb-6">Order Summary</h2>
                        <div className="border-t border-site pt-4 mb-4 space-y-3">
                            <div className="flex justify-between text-sm text-muted">
                                <span>Subtotal</span><span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted">Shipping</span>
                                <span className="text-price text-[9px] uppercase font-semibold tracking-widest">Free</span>
                            </div>
                        </div>
                        <div className="border-t border-site pt-4 mb-7 flex justify-between items-center">
                            <span className="text-site font-serif">Total</span>
                            <span className="text-price font-bold text-[1.4rem]">${cartTotal.toFixed(2)}</span>
                        </div>
                        <motion.button
                            whileHover={{ backgroundColor: '#4f46e5' }} whileTap={{ scale: 0.98 }}
                            onClick={() => setShowModal(true)}
                            className="w-full py-4 bg-accent text-white border-none uppercase tracking-[0.3em] text-[10px] cursor-pointer rounded"
                        >💳 Proceed to Payment</motion.button>
                        <p className="mt-3 text-[9px] text-muted text-center uppercase tracking-[0.2em]">🔒 Secure Checkout</p>
                    </motion.div>
                </div>
            </div>

            {/* ─── PAYMENT MODAL ─── */}
            <AnimatePresence>
                {showModal && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={e => { if (e.target === e.currentTarget && !paying) setShowModal(false); }}
                        className="fixed inset-0 bg-black/55 backdrop-blur-sm z-[1000] flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 50, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.9, y: 50, opacity: 0 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                            className="bg-white rounded-2xl w-full max-w-[440px] overflow-hidden shadow-2xl"
                        >
                            {/* Modal header */}
                            <div className="bg-accent p-5 flex justify-between items-center">
                                <div>
                                    <p className="text-white/70 text-[11px]">Pay to</p>
                                    <p className="text-white font-serif font-bold text-[1.1rem]">Luxury Store</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-white/70 text-[11px]">Amount</p>
                                    <p className="text-white font-bold text-[1.2rem]">${cartTotal.toFixed(2)}</p>
                                </div>
                            </div>

                            <div className="p-7">
                                {paid ? (
                                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-6">
                                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}
                                            className="text-[3.5rem] mb-3">✅</motion.div>
                                        <p className="text-green-600 font-bold text-[1.1rem]">Payment Successful!</p>
                                        <p className="text-zinc-400 text-[13px] mt-1">Redirecting to order confirmation...</p>
                                    </motion.div>
                                ) : (
                                    <>
                                        {/* Tabs */}
                                        <div className="flex border-b-2 border-zinc-100 mb-6">
                                            {['card','upi'].map(t => (
                                                <button key={t} onClick={() => setTab(t)}
                                                    className={`flex-1 py-2.5 border-none bg-transparent cursor-pointer text-[13px] font-medium uppercase tracking-wider transition-all ${tab===t?'text-indigo-600 border-b-2 border-indigo-600 -mb-0.5 font-bold':'text-zinc-400'}`}
                                                >{t==='card'?'💳 Card':'📱 UPI'}</button>
                                            ))}
                                        </div>

                                        <form onSubmit={handlePay}>
                                            <AnimatePresence mode="wait">
                                                <motion.div key={tab} initial={{ x: tab==='card'?-20:20, opacity:0 }} animate={{ x:0, opacity:1 }} exit={{ x: tab==='card'?20:-20, opacity:0 }} transition={{ duration: 0.2 }}>
                                                    {tab==='card' ? (
                                                        <>
                                                            {[
                                                                { label:'Cardholder Name', field:'name', placeholder:'John Smith', type:'text' },
                                                                { label:'Card Number', field:'card', placeholder:'4111 1111 1111 1111', type:'text', maxLen:19, format: v=>formatCard(v) },
                                                            ].map(f => (
                                                                <div key={f.field} className="mb-4">
                                                                    <label className="block text-[11px] text-zinc-400 uppercase mb-1">{f.label}</label>
                                                                    <input value={form[f.field]}
                                                                        onChange={e => setForm({...form, [f.field]: f.format ? f.format(e.target.value) : e.target.value})}
                                                                        placeholder={f.placeholder} maxLength={f.maxLen} required type={f.type}
                                                                        className="w-full px-4 py-3 border border-zinc-200 rounded-lg text-sm text-zinc-800 focus:outline-none focus:border-indigo-400 transition-colors"
                                                                    />
                                                                </div>
                                                            ))}
                                                            <div className="grid grid-cols-2 gap-3 mb-5">
                                                                <div>
                                                                    <label className="block text-[11px] text-zinc-400 uppercase mb-1">Expiry</label>
                                                                    <input value={form.expiry} onChange={e=>setForm({...form,expiry:formatExpiry(e.target.value)})} placeholder="MM/YY" maxLength="5" required className="w-full px-4 py-3 border border-zinc-200 rounded-lg text-sm text-zinc-800 focus:outline-none focus:border-indigo-400 transition-colors" />
                                                                </div>
                                                                <div>
                                                                    <label className="block text-[11px] text-zinc-400 uppercase mb-1">CVV</label>
                                                                    <input value={form.cvv} onChange={e=>setForm({...form,cvv:e.target.value.replace(/\D/g,'').slice(0,3)})} placeholder="123" maxLength="3" required className="w-full px-4 py-3 border border-zinc-200 rounded-lg text-sm text-zinc-800 focus:outline-none focus:border-indigo-400 transition-colors" />
                                                                </div>
                                                            </div>
                                                        </>
                                                    ) : (
                                                        <div className="mb-5">
                                                            <label className="block text-[11px] text-zinc-400 uppercase mb-1">UPI ID</label>
                                                            <input value={form.upi} onChange={e=>setForm({...form,upi:e.target.value})} placeholder="yourname@upi" required className="w-full px-4 py-3 border border-zinc-200 rounded-lg text-sm text-zinc-800 focus:outline-none focus:border-indigo-400 transition-colors" />
                                                            <p className="mt-2 text-[11px] text-zinc-400">Enter any UPI ID to simulate payment</p>
                                                        </div>
                                                    )}
                                                </motion.div>
                                            </AnimatePresence>

                                            <motion.button type="submit" disabled={paying}
                                                whileTap={!paying?{scale:0.98}:{}}
                                                className={`w-full py-4 rounded-xl text-white text-[15px] font-semibold cursor-pointer border-none transition-colors flex items-center justify-center gap-2 ${paying?'bg-indigo-300 cursor-not-allowed':'bg-indigo-600 hover:bg-indigo-700'}`}
                                            >
                                                {paying
                                                    ? <><span style={{width:16,height:16,border:'2px solid rgba(255,255,255,0.4)',borderTop:'2px solid #fff',borderRadius:'50%',display:'inline-block',animation:'spin 0.8s linear infinite'}}/>Processing...</>
                                                    : `Pay $${cartTotal.toFixed(2)}`}
                                            </motion.button>
                                            <p className="text-center text-[10px] text-zinc-300 mt-3">🔒 256-bit SSL encrypted · Demo payment</p>
                                        </form>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default Cart;
