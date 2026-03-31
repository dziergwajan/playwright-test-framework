import { test, expect } from '../../fixtures/baseTest';

test.describe('Authentication API', () => {

  test('Authenticate user with valid credentials', async ({ api, defaultUser }) => {
    const response = await api.auth.postLoginRaw({
      email: defaultUser.email,
      password: defaultUser.password,
    });
    
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.access_token).toBeDefined();
    expect(typeof body.access_token).toBe('string');
  });

  test('Reject authentication with invalid credentials', async ({ api }) => {
    const response = await api.auth.postLoginRaw({
      email: 'invalid@example.com',
      password: 'wrongpassword',
    });
    
    expect(response.status()).toBe(401);
    
    const body = await response.json();
    expect(body.error).toBe('Unauthorized');
  });
});
