const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Get all products — supports ?page, ?limit, ?sort, ?search, ?category
router.get('/', async (req, res) => {
    try {
        const { page = 1, limit = 100, sort, search, category } = req.query;
        const query = {};

        if (search)   query.name     = { $regex: search,   $options: 'i' };
        if (category) query.category = { $regex: category, $options: 'i' };

        const sortMap = {
            price_asc:  { price: 1 },
            price_desc: { price: -1 },
            newest:     { createdAt: -1 },
        };
        const sortObj = sortMap[sort] || { createdAt: -1 };

        const products = await Product.find(query)
            .sort(sortObj)
            .limit(Number(limit))
            .skip((Number(page) - 1) * Number(limit));

        const total = await Product.countDocuments(query);
        res.json({ products, total, page: Number(page), pages: Math.ceil(total / limit) });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


// Create a product
router.post('/', async (req, res) => {
    const product = new Product({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        imageUrl: req.body.imageUrl,
        category: req.body.category
    });

    try {
        const newProduct = await product.save();
        res.status(201).json(newProduct);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Get single product
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update a product
router.put('/:id', async (req, res) => {
    try {
        const updated = await Product.findByIdAndUpdate(
            req.params.id,
            { name: req.body.name, description: req.body.description, price: req.body.price, imageUrl: req.body.imageUrl, category: req.body.category },
            { new: true, runValidators: true }
        );
        if (!updated) return res.status(404).json({ message: 'Product not found' });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete a product
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Product.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Product not found' });
        res.json({ message: 'Product deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
