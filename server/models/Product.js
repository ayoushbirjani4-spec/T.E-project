import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String, required: true, trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true, maxlength: 600 },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 140 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    sku: { type: String, required: true, unique: true, uppercase: true, trim: true },
    shortTagline: { type: String, required: true, trim: true, maxlength: 180 },
    description: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Office & Print', 'Artisan & Seeded', 'Kraft & Packaging', 'Notebooks & Journals'],
    },
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, min: 0 },
    gsm: { type: Number, required: true, min: 40, max: 600 },
    sheetsPerPack: { type: Number, required: true, min: 1 },
    dimensions: { type: String, required: true, trim: true },
    fiberSource: { type: String, required: true, trim: true },
    textureFinish: { type: String, required: true, trim: true },
    colorTone: { type: String, required: true, trim: true },
    wasteDivertedKg: { type: Number, required: true, min: 0.1 },
    stock: { type: Number, required: true, min: 0, default: 25 },
    isFeatured: { type: Boolean, default: false },
    isPlantable: { type: Boolean, default: false },
    image: { type: String, required: true, trim: true },
    reviews: [reviewSchema],
    averageRating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', shortTagline: 'text', description: 'text', fiberSource: 'text' });

productSchema.methods.recalculateRating = function recalculateRating() {
  this.numReviews = this.reviews.length;
  if (this.numReviews === 0) {
    this.averageRating = 0;
    return;
  }
  const sum = this.reviews.reduce((acc, r) => acc + r.rating, 0);
  this.averageRating = Number((sum / this.numReviews).toFixed(1));
};

export default mongoose.model('Product', productSchema);
