const request = require('supertest');
const app = require('./index');

describe('GET /', () => {
  it('returns status 200', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
  });
});
