import mongoose from 'mongoose';

const menuItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    rating: { type: Number, default: 0 },
    hearts: { type: Number, default: 0 },
    description: { type: String, required: true },
    image: { type: String, default: '' },
    price: { type: Number, required: true },
    category: { type: String, default: 'main' },
    popular: { type: Boolean, default: false },
    bestseller: { type: Boolean, default: false },
    special: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('MenuItem', menuItemSchema);
