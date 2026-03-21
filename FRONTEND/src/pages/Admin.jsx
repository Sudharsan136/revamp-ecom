import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const API = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/products`;
const emptyProduct = { name: '', description: '', price: '', imageUrl: '', category: '' };

const Admin = () => {
    const [product, setProduct]   = useState(emptyProduct);
    const [products, setProducts] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading]   = useState(true);
    const [visible, setVisible]   = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setVisible(true), 50);
        return () => clearTimeout(t);
    }, []);

    const fetchProducts = () => {
        setLoading(true);
        axios.get(API)
            .then(res => {
                const data = res.data?.products ?? res.data;
                setProducts(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    };
    useEffect(() => { fetchProducts(); }, []);

    const handleChange = e => setProduct({ ...product, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            editingId
                ? await axios.put(`${API}/${editingId}`, product)
                : await axios.post(API, product);
            alert(editingId ? 'Product updated!' : 'Product added!');
            setProduct(emptyProduct); setEditingId(null); fetchProducts();
        } catch (err) {
            alert('Action Failed: ' + (err.response?.data?.message || err.message));
        }
    };

    const handleEdit = item => {
        setEditingId(item._id);
        setProduct({ name: item.name, description: item.description, price: item.price, imageUrl: item.imageUrl, category: item.category });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async id => {
        if (!window.confirm('Delete this product?')) return;
        try { await axios.delete(`${API}/${id}`); fetchProducts(); }
        catch { alert('Delete failed'); }
    };

    const inputCls = "form-input rounded";

    return (
        <div className="bg-site min-h-screen text-site px-6 py-20 transition-colors duration-300">
            {/* Header */}
            <div className="text-center mb-12">
                <motion.p initial={{ opacity: 0, y: -10 }} animate={visible ? { opacity: 1, y: 0 } : {}}
                    className="text-muted uppercase tracking-[0.4em] text-[9px] mb-2"
                >Admin Dashboard</motion.p>
                <motion.h1 initial={{ opacity: 0, y: -10 }} animate={visible ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
                    className="text-site font-serif text-[2.2rem]"
                >{editingId ? 'Edit Product' : 'Add New Product'}</motion.h1>
                <motion.div initial={{ scaleX: 0 }} animate={visible ? { scaleX: 1 } : {}} transition={{ delay: 0.3, duration: 0.5 }}
                    className="mx-auto mt-3 accent-bar-center w-12"
                    style={{ transformOrigin: 'center' }}
                />
            </div>

            {/* Form card */}
            <motion.div
                initial={{ opacity: 0, y: 30 }} animate={visible ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
                className="bg-card border border-site rounded-lg p-8 max-w-[560px] mx-auto mb-16 shadow-md"
            >
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div>
                        <label className="block text-muted text-[8px] uppercase tracking-[0.3em] mb-2">Product Name</label>
                        <input name="name" value={product.name} onChange={handleChange} className={inputCls} placeholder="e.g. Silk Cashmere Scarf" required />
                    </div>
                    <div>
                        <label className="block text-muted text-[8px] uppercase tracking-[0.3em] mb-2">Description</label>
                        <textarea name="description" value={product.description} onChange={handleChange} rows="4"
                            className={`${inputCls} resize-none`} placeholder="Narrative of the piece..." required />
                    </div>
                    <div className="grid grid-cols-2 gap-5">
                        <div>
                            <label className="block text-muted text-[8px] uppercase tracking-[0.3em] mb-2">Price (USD)</label>
                            <input name="price" type="number" value={product.price} onChange={handleChange} className={inputCls} placeholder="0.00" required />
                        </div>
                        <div>
                            <label className="block text-muted text-[8px] uppercase tracking-[0.3em] mb-2">Category</label>
                            <input name="category" value={product.category} onChange={handleChange} className={inputCls} placeholder="e.g. Accessories" required />
                        </div>
                    </div>
                    <div>
                        <label className="block text-muted text-[8px] uppercase tracking-[0.3em] mb-2">Image URL</label>
                        <input name="imageUrl" value={product.imageUrl} onChange={handleChange} className={inputCls} placeholder="https://..." required />
                    </div>
                    {product.imageUrl && (
                        <img src={product.imageUrl} alt="Preview"
                            className="w-full h-[180px] object-cover rounded border border-site opacity-80"
                            onError={e => { e.target.style.display='none'; }}
                        />
                    )}
                    <div className="flex gap-3 mt-2">
                        <motion.button type="submit"
                            whileHover={{ backgroundColor: 'var(--accent)', color: '#fff' }} whileTap={{ scale: 0.97 }}
                            className="flex-1 py-4 bg-site text-bg border-none uppercase tracking-[0.3em] text-[10px] cursor-pointer rounded transition-colors"
                            style={{ background: 'var(--text)', color: 'var(--bg)' }}
                        >{editingId ? 'Update Product' : 'Add Product'}</motion.button>
                        {editingId && (
                            <button type="button"
                                onClick={() => { setProduct(emptyProduct); setEditingId(null); }}
                                className="px-6 py-4 bg-transparent border border-site text-muted uppercase tracking-[0.2em] text-[10px] cursor-pointer rounded hover:border-red-400 hover:text-red-400 transition-colors"
                            >Cancel</button>
                        )}
                    </div>
                </form>
            </motion.div>

            {/* Product list */}
            <div className="max-w-[800px] mx-auto">
                <div className="flex justify-between items-end mb-6">
                    <div>
                        <p className="text-muted text-[9px] uppercase tracking-[0.3em] mb-1">Inventory</p>
                        <h2 className="text-site font-serif text-[1.6rem]">All Products</h2>
                    </div>
                    <span className="text-muted text-[12px]">{products.length} items</span>
                </div>

                {loading ? (
                    <div className="flex justify-center py-10">
                        <div style={{ width:32, height:32, border:'3px solid var(--border)', borderTop:'3px solid var(--accent)', borderRadius:'50%', animation:'spin 1s linear infinite' }} />
                    </div>
                ) : products.length === 0 ? (
                    <p className="text-center text-muted py-10 tracking-[0.3em] text-[11px] uppercase">No products yet.</p>
                ) : (
                    <div className="flex flex-col gap-3">
                        {products.map(item => (
                            <motion.div key={item._id}
                                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-5 bg-card border border-site rounded-lg p-4 shadow-sm"
                            >
                                <img src={item.imageUrl} alt={item.name} className="w-[72px] h-[72px] object-cover rounded shrink-0" />
                                <div className="flex-1">
                                    <h3 className="text-site font-serif text-[0.95rem] mb-1">{item.name}</h3>
                                    <p className="text-muted text-[9px] uppercase tracking-[0.2em]">{item.category}</p>
                                    <p className="text-price text-[13px] mt-1 font-semibold">${item.price}</p>
                                </div>
                                <div className="flex gap-2 shrink-0">
                                    <button onClick={() => handleEdit(item)}
                                        className="px-5 py-2 border border-site text-site bg-transparent text-[9px] uppercase tracking-[0.2em] cursor-pointer rounded hover:bg-accent hover:border-accent hover:text-white transition-all"
                                    >Edit</button>
                                    <button onClick={() => handleDelete(item._id)}
                                        className="px-5 py-2 border border-red-400 text-red-400 bg-transparent text-[9px] uppercase tracking-[0.2em] cursor-pointer rounded hover:bg-red-500 hover:text-white transition-all"
                                    >Delete</button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Admin;
