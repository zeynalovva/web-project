const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  make: { type: String, required: true, trim: true },
  model: { type: String, required: true, trim: true },
  year: { type: Number, required: true },
  price: { type: Number, required: true },
  mileage: { type: Number, default: 0 },
  engine: { type: String, trim: true },
  enginePower: { type: Number },
  fuelType: { type: String, trim: true },
  transmission: { type: String, trim: true },
  bodyType: { type: String, trim: true },
  color: { type: String, trim: true },
  city: { type: String, trim: true },
  isNew: { type: Boolean, default: false },
  isPremium: { type: Boolean, default: false },
  description: { type: String, trim: true },
  sellerName: { type: String, trim: true },
  sellerPhone: { type: String, trim: true },
  images: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
}, { suppressReservedKeysWarning: true });

module.exports = mongoose.model('Car', carSchema);
