import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    enum: ['temples', 'idols', 'renders', 'homedecor', 'modernarts', 'wallarts'],
    required: true
  },
  subcategory: {
    type: String,
    trim: true
  },
  price: {
    type: Number,
    min: 0,
    default: 0
  },
  dimensions: {
    height: Number,
    width: Number,
    depth: Number,
    unit: { type: String, default: 'ft' }
  },
  material: {
    type: String,
    trim: true
  },
  images: [{
    url: String,
    filename: String,
    isPrimary: { type: Boolean, default: false }
  }],
  tags: [{ type: String, trim: true }],
  status: {
    type: String,
    enum: ['active', 'inactive', 'draft'],
    default: 'active'
  },
  featured: {
    type: Boolean,
    default: false
  },
  isFavorite: {
    type: Boolean,
    default: false
  },
  views: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  specifications: { type: Map, of: String },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1, status: 1 });
productSchema.index({ isFavorite: 1 });

const Product = mongoose.model('Product', productSchema);
export default Product;
