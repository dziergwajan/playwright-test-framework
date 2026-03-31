import { BaseService } from './BaseService';
import { User } from '../types/user';

export class AuthService extends BaseService {
  
  async login(user: User): Promise<string> {
    const response = await this.request.post('/users/login', {
      data: {
        email: user.email,
        password: user.password,
      },
    });
    
    if (!response.ok()) {
      throw new Error(`Login failed with status ${response.status()}`);
    }

    const body = await response.json();
    return body.access_token;
  }
  
  async postLoginRaw(data: any) {
    return await this.request.post('/users/login', { data });
  }
}
