const router = require('express').Router();
let Item = require('../models/Item');

// 1. Add Item (POST)
router.post('/add', async (req, res) => {
    try {
        const newItem = new Item(req.body);
        await newItem.save();
        res.status(201).json("Item Added Successfully!");
    } catch (err) {
        res.status(400).json("Error: " + err);
    }
});

// 2. Get All Items (GET)
router.get('/', async (req, res) => {
    try {
        const items = await Item.find();
        res.json(items);
    } catch (err) {
        res.status(400).json("Error: " + err);
    }
});

module.exports = router;