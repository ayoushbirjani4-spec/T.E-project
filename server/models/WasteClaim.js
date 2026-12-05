import mongoose from 'mongoose';

const wasteClaimSchema = new mongoose.Schema(
  {
    claimCode: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    donorName: { type: String, required: true, trim: true },
    organization: { type: String, trim: true, default: 'Individual Household' },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    paperType: {
      type: String,
      required: true,
      enum: ['Office & Print Scrap', 'Cardboard & Kraft', 'Newspapers & Books', 'Mixed Campus Waste'],
    },
    estimatedKg: { type: Number, required: true, min: 1, max: 50000 },
    actualKg: { type: Number, min: 0, default: null },
    pickupAddress: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    preferredDate: { type: Date, required: true },
    notes: { type: String, trim: true, maxlength: 500, default: '' },
    status: {
      type: String,
      enum: ['Submitted', 'Scheduled', 'Collected', 'Pulped'],
      default: 'Submitted',
    },
    ecoCreditsAwarded: { type: Number, default: 0, min: 0 },
    creditsSettled: { type: Boolean, default: false },
    impactSnapshot: {
      treesSaved: { type: Number, default: 0 },
      waterLitersSaved: { type: Number, default: 0 },
      co2KgAvoided: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

export default mongoose.model('WasteClaim', wasteClaimSchema);
