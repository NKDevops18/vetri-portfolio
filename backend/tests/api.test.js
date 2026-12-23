import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, it } from 'node:test';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import sharp from 'sharp';
import request from 'supertest';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-suite-jwt-secret-key-at-least-32-chars';
process.env.ADMIN_EMAIL = 'admin@vetrivel.test';
process.env.ADMIN_NAME = 'S. Vetrivel';
process.env.ADMIN_PASSWORD = 'StrongTestPassword!2026';

const { createApp } = await import('../src/app.js');
const { ensureSeedData } = await import('../src/utils/seedService.js');
const { ContactMessage } = await import('../src/models/ContactMessage.js');
const { Skill } = await import('../src/models/Skill.js');

let mongod;
let app;

before(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri('vetrivel_test'));
  app = createApp();
});

after(async () => {
  await mongoose.disconnect();
  if (mongod) {
    await mongod.stop();
  }
});

beforeEach(async () => {
  await mongoose.connection.db.dropDatabase();
  await ensureSeedData();
});

describe('Portfolio API Integration Suite', () => {
  it('returns health status and seeded public portfolio data', async () => {
    const health = await request(app).get('/api/health');
    assert.equal(health.status, 200);
    assert.equal(health.body.status, 'ok');
    assert.equal(health.body.database, 'connected');

    const portfolio = await request(app).get('/api/portfolio');
    assert.equal(portfolio.status, 200);
    assert.equal(portfolio.body.profile.name, 'S. VETRIVEL');
    assert.equal(portfolio.body.technicalSkills.length, 6);
    assert.equal(portfolio.body.relevantKnowledge.length, 4);
    assert.equal(portfolio.body.education.length, 1);
    assert.equal(portfolio.body.experiences.length, 1);
  });

  it('rejects unauthenticated access to protected admin routes and has no registration route', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      email: 'attacker@example.com',
      password: 'Password123!',
    });
    assert.equal(reg.status, 404);

    const adminMessages = await request(app).get('/api/admin/messages');
    assert.equal(adminMessages.status, 401);

    const adminProfile = await request(app).put('/api/admin/profile').send({});
    assert.equal(adminProfile.status, 401);
  });

  it('authenticates admin via HttpOnly cookie and performs full CRUD', async () => {
    const agent = request.agent(app);

    const badLogin = await agent.post('/api/auth/login').send({
      email: 'admin@vetrivel.test',
      password: 'WrongPassword!',
    });
    assert.equal(badLogin.status, 401);

    const goodLogin = await agent.post('/api/auth/login').send({
      email: 'admin@vetrivel.test',
      password: 'StrongTestPassword!2026',
    });
    assert.equal(goodLogin.status, 200);
    assert.equal(goodLogin.body.admin.email, 'admin@vetrivel.test');

    const cookies = goodLogin.headers['set-cookie'] || [];
    assert.ok(cookies.some((c) => c.includes('HttpOnly')));

    // Verify /api/auth/me
    const me = await agent.get('/api/auth/me');
    assert.equal(me.status, 200);
    assert.equal(me.body.admin.role, 'admin');

    // Create, update, delete skill
    const createdSkill = await agent.post('/api/admin/skills').send({
      index: '07',
      name: 'Multimeter Diagnostics',
      category: 'Sensors & Testing',
      kind: 'technical',
      description: 'Resistance and continuity checks for thermistor leads.',
      order: 7,
    });
    assert.equal(createdSkill.status, 201);
    const skillId = createdSkill.body.skill._id;

    const updatedSkill = await agent.put(`/api/admin/skills/${skillId}`).send({
      index: '07',
      name: 'Digital Multimeter Diagnostics',
      category: 'Sensors & Testing',
      kind: 'technical',
      description: 'Resistance and continuity verification for thermistor leads.',
      order: 7,
    });
    assert.equal(updatedSkill.status, 200);
    assert.equal(updatedSkill.body.skill.name, 'Digital Multimeter Diagnostics');

    const deletedSkill = await agent.delete(`/api/admin/skills/${skillId}`);
    assert.equal(deletedSkill.status, 200);
    assert.equal(await Skill.findById(skillId), null);

    // Update profile
    const profileRes = await agent.get('/api/admin/profile');
    const p = profileRes.body.profile;
    const updatedProfile = await agent.put('/api/admin/profile').send({
      name: p.name,
      displayName: p.displayName,
      monogram: p.monogram,
      degree: p.degree,
      graduationYear: p.graduationYear,
      college: p.college,
      tagline: 'Precision Sensor Testing & Quality Engineering',
      locationLabel: p.locationLabel,
      phoneDisplay: p.phoneDisplay,
      email: p.email,
      linkedinUrl: p.linkedinUrl,
      githubUrl: p.githubUrl,
      personalStatement: p.personalStatement,
      careerObjective: p.careerObjective,
      targetAreas: p.targetAreas,
      languages: p.languages,
      additionalSkills: p.additionalSkills,
    });
    assert.equal(updatedProfile.status, 200);
    assert.equal(
      updatedProfile.body.profile.tagline,
      'Precision Sensor Testing & Quality Engineering'
    );

    // Update education & experience
    const eduList = await agent.get('/api/admin/education');
    assert.equal(eduList.status, 200);
    const eduId = eduList.body.education[0]._id;
    const eduUpdate = await agent.put(`/api/admin/education/${eduId}`).send({
      degree: 'B.E. Mechanical Engineering',
      institution: 'Pandiyan Saraswathi Yadav Engineering College',
      graduationYear: '2026',
      highlights: ['Production & Sensor Testing Exposure'],
      order: 1,
    });
    assert.equal(eduUpdate.status, 200);

    const expList = await agent.get('/api/admin/experience');
    assert.equal(expList.status, 200);
    const expId = expList.body.experiences[0]._id;
    const expUpdate = await agent.put(`/api/admin/experience/${expId}`).send({
      company: expList.body.experiences[0].company,
      role: expList.body.experiences[0].role,
      year: '2026',
      highlights: expList.body.experiences[0].highlights,
      processStages: expList.body.experiences[0].processStages,
      order: 1,
    });
    assert.equal(expUpdate.status, 200);

    // Logout clears session
    const logoutRes = await agent.post('/api/auth/logout');
    assert.equal(logoutRes.status, 200);
    const afterLogout = await agent.get('/api/auth/me');
    assert.equal(afterLogout.status, 401);
  });

  it('validates, optimizes, and serves uploaded profile photos while blocking fake scripts', async () => {
    const agent = request.agent(app);
    await agent.post('/api/auth/login').send({
      email: 'admin@vetrivel.test',
      password: 'StrongTestPassword!2026',
    });

    // Reject spoofed file masquerading as PNG
    const badUpload = await agent
      .post('/api/admin/profile/photo')
      .attach('photo', Buffer.from('<script>alert(1)</script>'), {
        filename: 'evil.png',
        contentType: 'image/png',
      });
    assert.equal(badUpload.status, 400);

    // Create valid PNG via sharp and upload
    const validPng = await sharp({
      create: { width: 120, height: 150, channels: 3, background: { r: 43, g: 0, b: 13 } },
    })
      .png()
      .toBuffer();

    const goodUpload = await agent
      .post('/api/admin/profile/photo')
      .attach('photo', validPng, {
        filename: 'portrait.png',
        contentType: 'image/png',
      });
    assert.equal(goodUpload.status, 200);
    assert.equal(goodUpload.body.image.storage, 'mongodb');
    assert.ok(goodUpload.body.image.url.startsWith('/api/portfolio/photo'));

    const served = await request(app).get('/api/portfolio/photo');
    assert.equal(served.status, 200);
    assert.equal(served.headers['content-type'], 'image/webp');
    assert.equal(served.headers['x-content-type-options'], 'nosniff');
  });

  it('validates contact submissions, blocks honeypot/duplicates/rate-limits, and supports admin delete', async () => {
    const validPayload = {
      name: 'Hiring Lead',
      email: 'lead@company.com',
      subject: 'Production Engineer Role',
      message: 'We would like to discuss a full-time mechanical role.',
    };

    const created = await request(app).post('/api/contact').send(validPayload);
    assert.equal(created.status, 201);

    // Duplicate check (same email + subject + message within 10 mins)
    const duplicate = await request(app).post('/api/contact').send(validPayload);
    assert.equal(duplicate.status, 409);

    // Honeypot check
    const bot = await request(app).post('/api/contact').send({
      ...validPayload,
      subject: 'Bot test',
      website: 'http://spam.example.com',
    });
    assert.equal(bot.status, 400);

    // NoSQL operator injection sanitization check
    const sanitized = await request(app)
      .post('/api/contact')
      .send({
        name: 'Clean User',
        email: 'clean@company.com',
        subject: 'Valid Subject',
        message: 'Testing sanitizer safety cleanly.',
        $gt: '',
      });
    assert.equal(sanitized.status, 201);

    // Rate limit check (5 requests max per minute)
    for (let i = 0; i < 2; i += 1) {
      await request(app)
        .post('/api/contact')
        .send({
          name: `Tester ${i}`,
          email: `tester${i}@company.com`,
          subject: `Subject ${i}`,
          message: `Distinct inquiry message number ${i} here.`,
        });
    }
    const sixth = await request(app).post('/api/contact').send({
      name: 'Rate Limited',
      email: 'rate@company.com',
      subject: 'Overflow',
      message: 'This sixth request in one minute must hit 429.',
    });
    assert.equal(sixth.status, 429);

    // Admin reads & deletes message
    const agent = request.agent(app);
    await agent.post('/api/auth/login').send({
      email: 'admin@vetrivel.test',
      password: 'StrongTestPassword!2026',
    });

    const msgs = await agent.get('/api/admin/messages');
    assert.equal(msgs.status, 200);
    assert.ok(msgs.body.messages.length >= 2);
    const firstId = msgs.body.messages[0]._id;

    const del = await agent.delete(`/api/admin/messages/${firstId}`);
    assert.equal(del.status, 200);
    assert.equal(await ContactMessage.findById(firstId), null);
  });
});
