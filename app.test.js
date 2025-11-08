const request = require('supertest');
const app = require('./HandleRequestInExpress');


describe('GET /user/:userid', () => {
  it('should return user object with correct userid and description', async () => {
    const res = await request(app).get('/user/42');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({
      userid: "42",
      userDesc: "Description for User 42."
    });
  });
});