import WasteClaim from '../models/WasteClaim.js';
import User from '../models/User.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';
import { IMPACT_FACTORS, calculateImpact } from '../utils/impact.js';

function generateClaimCode() {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `REC-${new Date().getFullYear()}-${rand}`;
}

export const createWasteClaim = asyncHandler(async (req, res) => {
  const {
    donorName,
    organization,
    email,
    phone,
    paperType,
    estimatedKg,
    pickupAddress,
    city,
    preferredDate,
    notes,
  } = req.body;

  if (!donorName || !email || !phone || !paperType || !estimatedKg || !pickupAddress || !city || !preferredDate) {
    throw new ApiError(400, 'Please fill in all required waste reclamation pickup details.');
  }

  const kg = Number(estimatedKg);
  if (Number.isNaN(kg) || kg < 1) {
    throw new ApiError(400, 'Estimated waste paper weight must be at least 1 kg.');
  }

  const impact = calculateImpact(kg);
  const projectedCredits = Math.round(kg * IMPACT_FACTORS.CREDITS_PER_KG);

  const claim = await WasteClaim.create({
    claimCode: generateClaimCode(),
    user: req.user ? req.user._id : null,
    donorName: donorName.trim(),
    organization: (organization || req.user?.organization || 'Individual Household').trim(),
    email: email.toLowerCase().trim(),
    phone: phone.trim(),
    paperType,
    estimatedKg: kg,
    pickupAddress: pickupAddress.trim(),
    city: city.trim(),
    preferredDate: new Date(preferredDate),
    notes: (notes || '').trim(),
    status: 'Submitted',
    ecoCreditsAwarded: projectedCredits,
    impactSnapshot: {
      treesSaved: impact.treesSaved,
      waterLitersSaved: impact.waterLitersSaved,
      co2KgAvoided: impact.co2KgAvoided,
    },
  });

  res.status(201).json({
    claim,
    message: `Reclamation claim ${claim.claimCode} submitted! Estimated ${projectedCredits} Eco-Credits upon collection.`,
  });
});

export const getMyWasteClaims = asyncHandler(async (req, res) => {
  const claims = await WasteClaim.find({
    $or: [{ user: req.user._id }, { email: req.user.email }],
  }).sort({ createdAt: -1 });
  res.json({ claims });
});

export const getAllWasteClaims = asyncHandler(async (req, res) => {
  const claims = await WasteClaim.find()
    .populate('user', 'name email organization ecoCredits')
    .sort({ createdAt: -1 });
  res.json({ claims });
});

export const updateWasteClaimStatus = asyncHandler(async (req, res) => {
  const { status, actualKg } = req.body;
  const allowed = ['Submitted', 'Scheduled', 'Collected', 'Pulped'];
  if (!allowed.includes(status)) {
    throw new ApiError(400, `Status must be one of: ${allowed.join(', ')}`);
  }

  const claim = await WasteClaim.findById(req.params.id);
  if (!claim) {
    throw new ApiError(404, 'Waste reclamation claim not found.');
  }

  const effectiveKg =
    actualKg !== undefined && actualKg !== null && actualKg !== ''
      ? Math.max(0.5, Number(actualKg))
      : claim.actualKg ?? claim.estimatedKg;

  if (actualKg !== undefined && actualKg !== null && actualKg !== '') {
    claim.actualKg = effectiveKg;
  }

  const impact = calculateImpact(effectiveKg);
  claim.impactSnapshot = {
    treesSaved: impact.treesSaved,
    waterLitersSaved: impact.waterLitersSaved,
    co2KgAvoided: impact.co2KgAvoided,
  };
  claim.ecoCreditsAwarded = Math.round(effectiveKg * IMPACT_FACTORS.CREDITS_PER_KG);
  claim.status = status;

  // Settle Eco-Credits to user once when waste reaches Collected or Pulped
  if ((status === 'Collected' || status === 'Pulped') && !claim.creditsSettled) {
    claim.actualKg = effectiveKg;
    claim.creditsSettled = true;
    const recipientUser = claim.user
      ? await User.findById(claim.user)
      : await User.findOne({ email: claim.email });

    if (recipientUser) {
      recipientUser.ecoCredits += claim.ecoCreditsAwarded;
      recipientUser.totalWasteReclaimedKg = Number(
        (recipientUser.totalWasteReclaimedKg + effectiveKg).toFixed(2)
      );
      await recipientUser.save();
    }
  }

  await claim.save();
  res.json({ claim });
});
