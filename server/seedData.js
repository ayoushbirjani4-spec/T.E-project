import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';
import WasteClaim from './models/WasteClaim.js';
import { calculateImpact, IMPACT_FACTORS } from './utils/impact.js';

export const SEED_PRODUCTS = [
  {
    name: 'Khazaano Everyday Eco-Ream (A4)',
    slug: 'khazaano-everyday-eco-ream-a4',
    sku: 'KHZ-OFF-080',
    shortTagline: 'Jam-free 80 GSM office & campus print paper made from 100% reclaimed sheets.',
    description:
      'Engineered from sorted university exam scripts and corporate office printouts, our Everyday Eco-Ream delivers crisp contrast for laser and inkjet printers without chlorine bleaching. Each ream closes the loop on over 3 kg of discarded office waste.',
    category: 'Office & Print',
    price: 9.5,
    compareAtPrice: 12.0,
    gsm: 80,
    sheetsPerPack: 500,
    dimensions: 'A4 (210 × 297 mm)',
    fiberSource: '100% Post-Consumer Office & University Scrap',
    textureFinish: 'Smooth Uncoated Matte',
    colorTone: 'Warm Natural Ivory',
    wasteDivertedKg: 3.1,
    stock: 85,
    isFeatured: true,
    isPlantable: false,
    image: '/images/products/office-ream.svg',
  },
  {
    name: 'Heritage Cream Letterhead (A4)',
    slug: 'heritage-cream-letterhead-a4',
    sku: 'KHZ-OFF-110',
    shortTagline: 'Substantial 110 GSM executive cream stock with subtle natural fiber flecks.',
    description:
      'Milled for proposals, certificates, and brand stationery, Heritage Cream preserves the warm unbleached parchment tone of our logo canvas. Subtle cellulose fibers give every printed page tactile authenticity.',
    category: 'Office & Print',
    price: 14.0,
    compareAtPrice: 17.5,
    gsm: 110,
    sheetsPerPack: 250,
    dimensions: 'A4 (210 × 297 mm)',
    fiberSource: '85% Reclaimed Archival Paper + 15% Cotton Rag',
    textureFinish: 'Fine Vellum Grain',
    colorTone: 'Unbleached Cream',
    wasteDivertedKg: 2.2,
    stock: 48,
    isFeatured: true,
    isPlantable: false,
    image: '/images/products/cream-letterhead.svg',
  },
  {
    name: 'Wildflower Seeded Plantable Sheets',
    slug: 'wildflower-seeded-plantable-sheets',
    sku: 'KHZ-ART-240',
    shortTagline: 'Hand-pulped 240 GSM deckle sheets embedded with non-GMO basil & marigold seeds.',
    description:
      'After you send an invitation, thank-you card, or product tag, simply soak this sheet in water and press it into soil. Crafted from soft reclaimed cotton-pulp slurry and dried at low temperatures to protect seed germination.',
    category: 'Artisan & Seeded',
    price: 16.5,
    compareAtPrice: 20.0,
    gsm: 240,
    sheetsPerPack: 25,
    dimensions: 'A5 (148 × 210 mm)',
    fiberSource: '100% Reclaimed Cotton & Print Trim Pulp',
    textureFinish: 'Hand-Pressed Deckle Edge',
    colorTone: 'Sprout Speckled Cream',
    wasteDivertedKg: 0.9,
    stock: 60,
    isFeatured: true,
    isPlantable: true,
    image: '/images/products/seeded-paper.svg',
  },
  {
    name: 'Botanical Deckle Cardstock (300 GSM)',
    slug: 'botanical-deckle-cardstock-300',
    sku: 'KHZ-ART-300',
    shortTagline: 'Heavyweight artisan cardstock infused with upcycled leaf & bark fibers.',
    description:
      'Built for letterpress, calligraphy, wedding suites, and packaging hang-tags. Each batch blends reclaimed bookbinder trims with fallen botanical inclusions for unmistakable tactile depth.',
    category: 'Artisan & Seeded',
    price: 18.0,
    compareAtPrice: 22.0,
    gsm: 300,
    sheetsPerPack: 30,
    dimensions: '5 × 7 in (127 × 178 mm)',
    fiberSource: '90% Reclaimed Book Trim + 10% Botanical Fiber',
    textureFinish: 'Heavy Cold-Press Deckle',
    colorTone: 'Earthy Bark & Sage',
    wasteDivertedKg: 1.25,
    stock: 40,
    isFeatured: false,
    isPlantable: false,
    image: '/images/products/deckle-cardstock.svg',
  },
  {
    name: 'Raw Bark Kraft Wrapping Roll',
    slug: 'raw-bark-kraft-wrapping-roll',
    sku: 'KHZ-KRF-120',
    shortTagline: 'Tear-resistant 120 GSM unbleached kraft roll for zero-plastic parcel wrapping.',
    description:
      'Made from reclaimed corrugated cartons and shipping liners, our Raw Bark Kraft Roll replaces bubble wrap and poly-mailers with rugged, 100% compostable paper protection.',
    category: 'Kraft & Packaging',
    price: 12.0,
    compareAtPrice: 15.0,
    gsm: 120,
    sheetsPerPack: 20,
    dimensions: '50 cm × 20 m Roll',
    fiberSource: '100% Reclaimed Corrugated & Carton Waste',
    textureFinish: 'Natural Ribbed Kraft',
    colorTone: 'Warm Bark Brown',
    wasteDivertedKg: 2.6,
    stock: 72,
    isFeatured: true,
    isPlantable: false,
    image: '/images/products/kraft-roll.svg',
  },
  {
    name: 'Reclaimed Rigid Boxboard Sheets',
    slug: 'reclaimed-rigid-boxboard-sheets',
    sku: 'KHZ-KRF-400',
    shortTagline: 'Sturdy 400 GSM eco-mailer & bookbinding board from multi-ply waste pulp.',
    description:
      'Ideal for e-commerce brands shipping prints, books, and apparel, as well as architecture students building scale models. Clean-cut sheets with high crush resistance.',
    category: 'Kraft & Packaging',
    price: 22.0,
    compareAtPrice: 26.0,
    gsm: 400,
    sheetsPerPack: 40,
    dimensions: 'A3 (297 × 420 mm)',
    fiberSource: '100% Reclaimed Packaging & Mill Scrap',
    textureFinish: 'Dense Calendered Board',
    colorTone: 'Deep Kraft Umber',
    wasteDivertedKg: 4.5,
    stock: 34,
    isFeatured: false,
    isPlantable: false,
    image: '/images/products/boxboard-sheets.svg',
  },
  {
    name: 'Khazaano Field Journal (A5 Dotted)',
    slug: 'khazaano-field-journal-a5-dotted',
    sku: 'KHZ-NBK-100',
    shortTagline: '160-page lay-flat dotted notebook bound in recycled kraft & forest-inked cover.',
    description:
      'Designed for founders, engineers, and students. Features bleed-resistant 100 GSM reclaimed pages printed with soy-based forest green dot grids and a raw kraft wraparound cover.',
    category: 'Notebooks & Journals',
    price: 11.5,
    compareAtPrice: 14.0,
    gsm: 100,
    sheetsPerPack: 80,
    dimensions: 'A5 (148 × 210 mm, 160 Pages)',
    fiberSource: '100% Reclaimed Notebook & Office Paper',
    textureFinish: 'Thread-Sewn Lay-Flat',
    colorTone: 'Kraft Cover / Cream Pages',
    wasteDivertedKg: 0.95,
    stock: 95,
    isFeatured: true,
    isPlantable: false,
    image: '/images/products/field-journal.svg',
  },
  {
    name: 'Studio Sketch & Ink Pad (A4)',
    slug: 'studio-sketch-ink-pad-a4',
    sku: 'KHZ-NBK-180',
    shortTagline: '60-sheet 180 GSM cold-press pad for ink, charcoal, markers, and light washes.',
    description:
      'Rich internal sizing keeps fountain pens and brush markers crisp with zero feathering. Pressed from reclaimed architectural plotter rolls and cotton Rag remnants.',
    category: 'Notebooks & Journals',
    price: 15.5,
    compareAtPrice: 19.0,
    gsm: 180,
    sheetsPerPack: 60,
    dimensions: 'A4 (210 × 297 mm)',
    fiberSource: '75% Reclaimed Plotter Paper + 25% Cotton Pulp',
    textureFinish: 'Medium Cold-Press Tooth',
    colorTone: 'Warm Chalk Cream',
    wasteDivertedKg: 1.4,
    stock: 52,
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
    name: 'Khazaano Founder',
    email: 'admin@khazaano.eco',
    password: 'Password123!',
    role: 'admin',
    organization: 'Khazaano Paper Mill',
    ecoCredits: 500,
    totalWasteReclaimedKg: 120,
  });

  const customer = await User.create({
    name: 'Amina Tariq',
    email: 'amina@campus.edu',
    password: 'Password123!',
    role: 'customer',
    organization: 'Green Campus Society',
    ecoCredits: 320,
    totalWasteReclaimedKg: 48,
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
            'Lovely natural paper texture and zero printer jams. Knowing it came from reclaimed paper makes every print meaningful.',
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
          product: products[6]._id,
          name: products[6].name,
          image: products[6].image,
          gsm: products[6].gsm,
          price: products[6].price,
          quantity: 2,
          wasteDivertedKg: products[6].wasteDivertedKg,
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
      subtotal: 51.5,
      shippingFee: 0,
      ecoCreditsUsed: 0,
      discountAmount: 0,
      totalAmount: 51.5,
      totalWasteDivertedKg: 11.2,
      status: 'Delivered',
      statusHistory: [
        { status: 'Pending', note: 'Order placed on Khazaano' },
        { status: 'Processing', note: 'Packed in zero-plastic kraft wrap' },
        { status: 'Shipped', note: 'Dispatched via local courier' },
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
      subtotal: 33.0,
      shippingFee: 4.5,
      ecoCreditsUsed: 100,
      discountAmount: 1.0,
      totalAmount: 36.5,
      totalWasteDivertedKg: 1.8,
      status: 'Processing',
      statusHistory: [
        { status: 'Pending', note: 'Order placed on Khazaano' },
        { status: 'Processing', note: 'Batching seeded sheets for dispatch' },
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
      estimatedKg: 48,
      actualKg: 48,
      pickupAddress: 'Student Center Loading Bay, University Road',
      city: 'Karachi',
      preferredDate: new Date(Date.now() - 10 * 86400000),
      notes: 'End-of-semester exam booklets and lab handouts sorted in 4 bundles.',
      status: 'Pulped',
      creditsSettled: true,
    },
    {
      claimCode: 'REC-2026-0102',
      user: admin._id,
      donorName: 'Zainab Printers Hub',
      organization: 'Zainab Offset Press',
      email: 'ops@zainabpress.pk',
      phone: '+92 321 5550199',
      paperType: 'Office & Print Scrap',
      estimatedKg: 145,
      actualKg: 152,
      pickupAddress: 'Plot 22, Print Market Lane',
      city: 'Lahore',
      preferredDate: new Date(Date.now() - 4 * 86400000),
      notes: 'Clean white trim offcuts ready on pallets.',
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
      estimatedKg: 35,
      pickupAddress: 'Library Annex Dock 2',
      city: 'Karachi',
      preferredDate: new Date(Date.now() + 2 * 86400000),
      notes: 'Flattened book shipment cartons.',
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
