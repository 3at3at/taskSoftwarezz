const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    mobileNumber: { type: String },
    countryISO: { type: String }, // Country ISO code (e.g., 'LB', 'US', 'IN') for flag display
    categoryId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'Category',
      default: null 
    }, // optional - item belongs to a category
  },
  { timestamps: true }
);

module.exports = mongoose.model('Item', ItemSchema);

