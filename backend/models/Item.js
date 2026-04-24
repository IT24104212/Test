const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
    itemName: { type: String, required: true },
    itemPrice: { type: Number, required: true },
    description: { type: String } // මේක අලුත් field එකක් කියලා හිතන්න
});

module.exports = mongoose.model('Item', ItemSchema);