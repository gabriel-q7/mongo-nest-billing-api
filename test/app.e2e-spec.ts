import request from 'supertest';

describe('Health (e2e)', () => {
  const baseUrl = process.env.E2E_BASE_URL ?? 'http://localhost:3000';

  it('GET /health returns ok', async () => {
    const res = await request(baseUrl).get('/health').expect(200);
    expect(res.body.ok).toBe(true);
  });
});
