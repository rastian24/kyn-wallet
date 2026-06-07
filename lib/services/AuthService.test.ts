import { describe, it, expect } from 'vitest';
import { AuthService } from './AuthService';

describe('AuthService', () => {
  it('should return true for valid credentials', async () => {
    const result = await AuthService.login({
      Email: 'tucorreo@ejemplo.com',
      Password: 'password123',
    });
    expect(result).toBe(true);
    expect(AuthService.isAuthenticated()).toBe(true);
  });

  it('should return false for invalid credentials', async () => {
    const result = await AuthService.login({
      Email: 'wrong@example.com',
      Password: 'wrongpassword',
    });
    expect(result).toBe(false);
  });

  it('exposes the current user after a successful login', async () => {
    await AuthService.login({
      Email: 'tucorreo@ejemplo.com',
      Password: 'password123',
    });
    const user = AuthService.getCurrentUser();
    expect(user).not.toBeNull();
    expect(user?.Email).toBe('tucorreo@ejemplo.com');
  });
});
