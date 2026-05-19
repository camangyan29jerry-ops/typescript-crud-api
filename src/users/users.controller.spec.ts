import request from 'supertest';
import { app } from '../server';
import { db } from '../_helpers/db';
import { Role } from '../_helpers/role';

describe('Users API', () => {
  // Clear the database before each test
  beforeEach(async () => {
    await db.User.destroy({ where: {} });
  });

  const validUser = {
    firstName: 'Test',
    lastName: 'User',
    email: 'test@example.com',
    role: Role.User,
    password: 'password123'
  };

  describe('POST /users', () => {
    it('should create a new user and exclude passwordHash', async () => {
      const res = await request(app)
        .post('/users')
        .send(validUser)
        .expect(200);

      expect(res.body).toHaveProperty('id');
      expect(res.body.firstName).toBe(validUser.firstName);
      expect(res.body).not.toHaveProperty('passwordHash');
      expect(res.body).not.toHaveProperty('password');
    });

    it('should return 400 for missing required fields', async () => {
      const res = await request(app)
        .post('/users')
        .send({ firstName: 'Test' })
        .expect(400);

      expect(res.body.message).toContain('"lastName" is required');
      expect(res.body.message).toContain('"email" is required');
    });

    it('should return 409 for duplicate email', async () => {
      await request(app).post('/users').send(validUser).expect(200);
      
      const res = await request(app)
        .post('/users')
        .send(validUser)
        .expect(409);
        
      expect(res.body.message).toContain('already registered');
    });
  });

  describe('GET /users', () => {
    it('should return all users', async () => {
      await request(app).post('/users').send(validUser).expect(200);

      const res = await request(app)
        .get('/users')
        .expect(200);

      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBe(1);
      expect(res.body[0].email).toBe(validUser.email);
    });
  });

  describe('DELETE /users/:id', () => {
    it('should delete an existing user', async () => {
      const createRes = await request(app).post('/users').send(validUser).expect(200);
      const userId = createRes.body.id;

      await request(app)
        .delete(`/users/${userId}`)
        .expect(200);

      const getRes = await request(app).get(`/users/${userId}`).expect(404);
      expect(getRes.body.message).toBe('User not found');
    });
  });
});
