import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../app.js';
import { seedDatabase } from '../seedData.js';

dotenv.config();

const TEST_MONGO_URI =
  process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017/khazaano_test';

describe('Khazaano MERN API Integration Tests', () => {
  let customerToken = '';
  let adminToken = '';
  let sampleProductId = '';
  let createdClaimId = '';
  let createdOrderId = '';

  before(async () => {
    process.env.NODE_ENV = 'test';
    await mongoose.connect(TEST_MONGO_URI);
    await seedDatabase({ reset: true });
  });

  after(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  });

  it('GET /api/health returns ok status', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'ok');
  });

  it('GET /api/products returns seeded recycled papers and filters by category', async () => {
    const allRes = await request(app).get('/api/products');
    assert.equal(allRes.status, 200);
    assert.ok(allRes.body.products.length >= 6);
    sampleProductId = allRes.body.products[0]._id;

    const seededRes = await request(app).get('/api/products?plantable=true');
    assert.equal(seededRes.status, 200);
    assert.equal(seededRes.body.products.length, 1);
    assert.equal(seededRes.body.products[0].isPlantable, true);

    const giftingRes = await request(app).get(
      `/api/products?category=${encodeURIComponent('Gifting & Invitations')}`
    );
    assert.equal(giftingRes.status, 200);
    assert.equal(giftingRes.body.products.length, 2);
    assert.equal(giftingRes.body.products[0].category, 'Gifting & Invitations');
  });

  it('POST /api/auth/register and /login authenticate customer & admin', async () => {
    const regRes = await request(app).post('/api/auth/register').send({
      name: 'Bilal Khan',
      email: 'bilal@studio.pk',
      password: 'Password123!',
      organization: 'Studio Craft',
    });
    assert.equal(regRes.status, 201);
    assert.equal(regRes.body.user.ecoCredits, 50);
    customerToken = regRes.body.token;

    const adminLogin = await request(app).post('/api/auth/login').send({
      email: 'admin@khazaano.eco',
      password: 'Password123!',
    });
    assert.equal(adminLogin.status, 200);
    assert.equal(adminLogin.body.user.role, 'admin');
    adminToken = adminLogin.body.token;
  });

  it('Customer cannot access admin endpoints (403)', async () => {
    const res = await request(app)
      .get('/api/analytics/admin')
      .set('Authorization', `Bearer ${customerToken}`);
    assert.equal(res.status, 403);
  });

  it('Waste Reclamation lifecycle settles Eco-Credits once upon Collected/Pulped', async () => {
    const claimRes = await request(app)
      .post('/api/waste-claims')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        donorName: 'Bilal Khan',
        organization: 'Studio Craft',
        email: 'bilal@studio.pk',
        phone: '+92 300 1112233',
        paperType: 'Office & Print Scrap',
        estimatedKg: 10,
        pickupAddress: '42 Design Lane',
        city: 'Karachi',
        preferredDate: new Date(Date.now() + 86400000).toISOString(),
      });
    assert.equal(claimRes.status, 201);
    createdClaimId = claimRes.body.claim._id;
    assert.equal(claimRes.body.claim.status, 'Submitted');

    // Admin marks Collected with actualKg = 12 => +120 Eco-Credits (50 + 120 = 170)
    const collectRes = await request(app)
      .patch(`/api/waste-claims/${createdClaimId}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'Collected', actualKg: 12 });
    assert.equal(collectRes.status, 200);
    assert.equal(collectRes.body.claim.creditsSettled, true);
    assert.equal(collectRes.body.claim.ecoCreditsAwarded, 120);

    // Moving to Pulped should NOT double-credit the user
    const pulpRes = await request(app)
      .patch(`/api/waste-claims/${createdClaimId}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'Pulped' });
    assert.equal(pulpRes.status, 200);

    const meRes = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${customerToken}`);
    assert.equal(meRes.body.user.ecoCredits, 170);
    assert.equal(meRes.body.user.totalWasteReclaimedKg, 12);
  });

  it('Order creation deducts stock & eco-credits, and cancellation restores them', async () => {
    const beforeProd = await request(app).get(`/api/products/${sampleProductId}`);
    const initialStock = beforeProd.body.product.stock;

    const orderRes = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        items: [{ productId: sampleProductId, quantity: 2 }],
        shippingAddress: {
          fullName: 'Bilal Khan',
          phone: '+92 300 1112233',
          street: '42 Design Lane',
          city: 'Karachi',
        },
        paymentMethod: 'Card (Demo)',
        ecoCreditsToRedeem: 100,
      });
    assert.equal(orderRes.status, 201);
    createdOrderId = orderRes.body.order._id;
    assert.equal(orderRes.body.order.ecoCreditsUsed, 100);
    assert.equal(orderRes.body.order.discountAmount, 200);
    assert.equal(orderRes.body.remainingEcoCredits, 70);

    const afterOrderProd = await request(app).get(`/api/products/${sampleProductId}`);
    assert.equal(afterOrderProd.body.product.stock, initialStock - 2);

    // Cancel order -> restores stock & credits
    const cancelRes = await request(app)
      .patch(`/api/orders/${createdOrderId}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'Cancelled' });
    assert.equal(cancelRes.status, 200);

    const afterCancelProd = await request(app).get(`/api/products/${sampleProductId}`);
    assert.equal(afterCancelProd.body.product.stock, initialStock);

    const meAfterCancel = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${customerToken}`);
    assert.equal(meAfterCancel.body.user.ecoCredits, 170);
  });
});
