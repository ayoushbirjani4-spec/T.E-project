import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';
import WasteClaim from './models/WasteClaim.js';
import { calculateImpact, IMPACT_FACTORS } from './utils/impact.js';

export const SEED_PRODUCTS = [
  {
    name: 'Reclaimed Gift Cards & Envelopes (Set of 12)',
    slug: 'reclaimed-gift-cards-envelopes',
    sku: 'KHZ-GFT-250',
    shortTagline: 'Handmade 250 GSM eco gift cards paired with unbleached kraft envelopes.',
    description:
      'Hand-pressed from sorted cotton-rag trimmings and campus paper scrap, this set of 12 folded gift cards and matching envelopes turns birthdays, thank-you notes, and celebration gifts into a zero-tree gesture.',
    category: 'Gifting & Invitations',
    price: 1200,
    compareAtPrice: 1500,
    gsm: 250,
    sheetsPerPack: 12,
    dimensions: 'A6 Card + C6 Envelope (105 × 148 mm)',
    fiberSource: '100% Reclaimed Cotton Trim & Campus Paper',
    textureFinish: 'Soft Hand-Pressed Vellum',
    colorTone: 'Warm Natural Ivory & Kraft',
    wasteDivertedKg: 1.6,
    stock: 40,
    isFeatured: true,
    isPlantable: false,
    image: '/images/products/gift-cards.svg',
  },
  {
    name: 'Handmade Event Invitations & Gift Tags (Pack of 15)',
    slug: 'handmade-event-invitations-gift-tags',
    sku: 'KHZ-GFT-280',
    shortTagline: 'Deckle-edged 280 GSM custom invitations, gift tags & twine wraps for intimate events.',
    description:
      'Crafted in small student batches for weddings, nikkah cards, campus events, and small gift hampers. Includes 15 textured invitation cards with matching gift tags and natural jute twine.',
    category: 'Gifting & Invitations',
    price: 2200,
    compareAtPrice: 2600,
    gsm: 280,
    sheetsPerPack: 15,
    dimensions: '5 × 7 in Cards + Gift Tags',
    fiberSource: '85% Reclaimed Archival Paper + 15% Cotton Rag',
    textureFinish: 'Hand-Pressed Deckle Edge',
    colorTone: 'Unbleached Cream & Forest Accent',
    wasteDivertedKg: 2.0,
    stock: 30,
    isFeatured: true,
    isPlantable: false,
    image: '/images/products/corporate-gifting.svg',
  },
  {
    name: 'Wildflower Seeded Plantable Sheets',
    slug: 'wildflower-seeded-plantable-sheets',
    sku: 'KHZ-ART-240',
    shortTagline: 'Hand-pulped 240 GSM deckle sheets embedded with non-GMO basil & marigold seeds.',
    description:
      'After you send an invitation, thank-you card, or gift note, simply soak this sheet in water and press it into soil. Crafted from soft reclaimed paper slurry and air-dried to protect seed germination.',
    category: 'Artisan & Seeded',
    price: 1450,
    compareAtPrice: 1800,
    gsm: 240,
    sheetsPerPack: 15,
    dimensions: 'A5 (148 × 210 mm)',
    fiberSource: '100% Reclaimed Cotton & Campus Print Scrap',
    textureFinish: 'Hand-Pressed Deckle Edge',
    colorTone: 'Sprout Speckled Cream',
    wasteDivertedKg: 0.9,
    stock: 35,
    isFeatured: true,
    isPlantable: true,
    image: '/images/products/seeded-paper.svg',
  },
  {
    name: 'Botanical Deckle Cardstock (250 GSM)',
    slug: 'botanical-deckle-cardstock-250',
    sku: 'KHZ-ART-250',
    shortTagline: 'Handmade artisan cardstock infused with dried petals & botanical fibers.',
    description:
      'Built for calligraphy, painting, bookmarks, and handmade gift tags. Each small batch blends reclaimed notebook trimmings with fallen botanical inclusions for unmistakable tactile depth.',
    category: 'Artisan & Seeded',
    price: 1600,
    compareAtPrice: 1950,
    gsm: 250,
    sheetsPerPack: 20,
    dimensions: '5 × 7 in (127 × 178 mm)',
    fiberSource: '90% Reclaimed Paper Scrap + 10% Botanical Fiber',
    textureFinish: 'Cold-Press Deckle',
    colorTone: 'Earthy Bark & Sage',
    wasteDivertedKg: 1.25,
    stock: 30,
    isFeatured: false,
    isPlantable: false,
    image: '/images/products/deckle-cardstock.svg',
  },
  {
    name: 'Khazaano Field Journal (A5 Dotted)',
    slug: 'khazaano-field-journal-a5-dotted',
    sku: 'KHZ-NBK-100',
    shortTagline: '120-page hand-stitched dotted notebook bound in a recycled kraft cover.',
    description:
      'Hand-bound by our student team for classes, sketches, and daily notes. Features smooth 100 GSM reclaimed pages and a sturdy kraft paper wraparound cover.',
    category: 'Notebooks & Journals',
    price: 950,
    compareAtPrice: 1200,
    gsm: 100,
    sheetsPerPack: 60,
    dimensions: 'A5 (148 × 210 mm, 120 Pages)',
    fiberSource: '100% Reclaimed Notebook & Exam Paper',
    textureFinish: 'Hand-Stitched Lay-Flat',
    colorTone: 'Kraft Cover / Cream Pages',
    wasteDivertedKg: 0.95,
    stock: 50,
    isFeatured: true,
    isPlantable: false,
    image: '/images/products/field-journal.svg',
  },
  {
    name: 'Studio Sketch & Note Pad (A4)',
    slug: 'studio-sketch-note-pad-a4',
    sku: 'KHZ-NBK-160',
    shortTagline: '40-sheet 160 GSM textured pad for ink, charcoal, sketching, and watercolor.',
    description:
      'Thick hand-pressed sheets ideal for architecture and design students working with ink, pencil, and light washes. Crafted from reclaimed drawing sheets and clean cotton scraps.',
    category: 'Notebooks & Journals',
    price: 1350,
    compareAtPrice: 1650,
    gsm: 160,
    sheetsPerPack: 40,
    dimensions: 'A4 (210 × 297 mm)',
    fiberSource: '80% Reclaimed Drawing Paper + 20% Cotton Pulp',
    textureFinish: 'Medium Cold-Press Tooth',
    colorTone: 'Warm Chalk Cream',
    wasteDivertedKg: 1.4,
    stock: 35,
    isFeatured: false,
    isPlantable: false,
    image: '/images/products/sketch-pad.svg',
  },
];

export async function seedDatabaseIfEmpty() {
  const existingCount = await Product.countDocuments();
  if (existingCount > 0) return false;
  await seedDatabase({ reset: false });
  return true;
}

export async function seedDatabase({ reset = true } = {}) {
  if (reset) {
    await Promise.all([
      Order.deleteMany({}),
      WasteClaim.deleteMany({}),
      Product.deleteMany({}),
      User.deleteMany({}),
    ]);
  }

  const admin = await User.create({
    name: 'Khazaano Team',
    email: 'admin@khazaano.eco',
    password: 'Password123!',
    role: 'admin',
    organization: 'Khazaano Student Paper Studio',
    ecoCredits: 500,
    totalWasteReclaimedKg: 32,
  });

  const customer = await User.create({
    name: 'Amina Tariq',
    email: 'amina@campus.edu',
    password: 'Password123!',
    role: 'customer',
    organization: 'Green Campus Society',
    ecoCredits: 220,
    totalWasteReclaimedKg: 18,
  });

  const products = await Product.insertMany(
    SEED_PRODUCTS.map((p) => ({
      ...p,
      reviews: [
        {
          user: customer._id,
          userName: customer.name,
          rating: 5,
          comment:
            'Lovely natural paper texture and careful handcrafting. Knowing it came from reclaimed campus paper makes every card and journal meaningful.',
        },
      ],
      averageRating: 5,
      numReviews: 1,
    }))
  );

  const sampleOrders = [
    {
      orderNumber: 'KHZ-2026-1001',
      user: customer._id,
      items: [
        {
          product: products[0]._id,
          name: products[0].name,
          image: products[0].image,
          gsm: products[0].gsm,
          price: products[0].price,
          quantity: 3,
          wasteDivertedKg: products[0].wasteDivertedKg,
        },
        {
          product: products[4]._id,
          name: products[4].name,
          image: products[4].image,
          gsm: products[4].gsm,
          price: products[4].price,
          quantity: 2,
          wasteDivertedKg: products[4].wasteDivertedKg,
        },
      ],
      shippingAddress: {
        fullName: 'Amina Tariq',
        phone: '+92 300 1234567',
        street: '14 University Road, Block C',
        city: 'Karachi',
        postalCode: '75270',
        country: 'Pakistan',
      },
      paymentMethod: 'Card (Demo)',
      paymentStatus: 'Paid',
      subtotal: 5500,
      shippingFee: 0,
      ecoCreditsUsed: 0,
      discountAmount: 0,
      totalAmount: 5500,
      totalWasteDivertedKg: 6.7,
      status: 'Delivered',
      statusHistory: [
        { status: 'Pending', note: 'Order placed on Khazaano' },
        { status: 'Processing', note: 'Wrapped in twine & kraft sleeve' },
        { status: 'Shipped', note: 'Dispatched via local rider' },
        { status: 'Delivered', note: 'Delivered to Green Campus Society' },
      ],
    },
    {
      orderNumber: 'KHZ-2026-1002',
      user: customer._id,
      items: [
        {
          product: products[2]._id,
          name: products[2].name,
          image: products[2].image,
          gsm: products[2].gsm,
          price: products[2].price,
          quantity: 2,
          wasteDivertedKg: products[2].wasteDivertedKg,
        },
      ],
      shippingAddress: {
        fullName: 'Amina Tariq',
        phone: '+92 300 1234567',
        street: '14 University Road, Block C',
        city: 'Karachi',
        postalCode: '75270',
        country: 'Pakistan',
      },
      paymentMethod: 'Cash on Delivery',
      paymentStatus: 'Pending',
      subtotal: 2900,
      shippingFee: 250,
      ecoCreditsUsed: 100,
      discountAmount: 200,
      totalAmount: 2950,
      totalWasteDivertedKg: 1.8,
      status: 'Processing',
      statusHistory: [
        { status: 'Pending', note: 'Order placed on Khazaano' },
        { status: 'Processing', note: 'Packing seeded sheets for dispatch' },
      ],
    },
  ];
  await Order.insertMany(sampleOrders);

  const claimsPayload = [
    {
      claimCode: 'REC-2026-0101',
      user: customer._id,
      donorName: 'Amina Tariq',
      organization: 'Green Campus Society',
      email: customer.email,
      phone: '+92 300 1234567',
      paperType: 'Mixed Campus Waste',
      estimatedKg: 18,
      actualKg: 18,
      pickupAddress: 'Student Center Gate, University Road',
      city: 'Karachi',
      preferredDate: new Date(Date.now() - 10 * 86400000),
      notes: 'End-of-semester exam booklets and handouts sorted in 3 bundles.',
      status: 'Pulped',
      creditsSettled: true,
    },
    {
      claimCode: 'REC-2026-0102',
      user: admin._id,
      donorName: 'Bilal Ahmed',
      organization: 'Campus Print Corner',
      email: 'ops@campusprint.pk',
      phone: '+92 321 5550199',
      paperType: 'Office & Print Scrap',
      estimatedKg: 24,
      actualKg: 26,
      pickupAddress: 'Shop 4, Student Arcade',
      city: 'Lahore',
      preferredDate: new Date(Date.now() - 4 * 86400000),
      notes: 'Clean white paper trimmings tied in two bags.',
      status: 'Collected',
      creditsSettled: true,
    },
    {
      claimCode: 'REC-2026-0103',
      user: customer._id,
      donorName: 'Amina Tariq',
      organization: 'Green Campus Society',
      email: customer.email,
      phone: '+92 300 1234567',
      paperType: 'Cardboard & Kraft',
      estimatedKg: 12,
      pickupAddress: 'Hostel Block B Common Room',
      city: 'Karachi',
      preferredDate: new Date(Date.now() + 2 * 86400000),
      notes: 'Flattened book parcel boxes and old folders.',
      status: 'Scheduled',
      creditsSettled: false,
    },
  ].map((c) => {
    const kg = c.actualKg ?? c.estimatedKg;
    const impact = calculateImpact(kg);
    return {
      ...c,
      ecoCreditsAwarded: Math.round(kg * IMPACT_FACTORS.CREDITS_PER_KG),
      impactSnapshot: {
        treesSaved: impact.treesSaved,
        waterLitersSaved: impact.waterLitersSaved,
        co2KgAvoided: impact.co2KgAvoided,
      },
    };
  });

  await WasteClaim.insertMany(claimsPayload);

  return { admin, customer, productsCount: products.length };
}
