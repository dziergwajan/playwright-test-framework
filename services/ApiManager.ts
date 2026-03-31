import { APIRequestContext, request } from '@playwright/test';
import { AuthService } from './AuthService';
import { ProductService } from './ProductService';

export class ApiManager {
  private requestContext: APIRequestContext | null = null;
  private readonly baseUrl: string;

  public auth!: AuthService;
  public product!: ProductService;

  constructor() {
    this.baseUrl = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';
  }

  async init() {
    this.requestContext = await request.newContext({
      baseURL: this.baseUrl,
    });

    this.auth = new AuthService(this.requestContext);
    this.product = new ProductService(this.requestContext);
  }

  async dispose() {
    if (this.requestContext) {
      await this.requestContext.dispose();
      this.requestContext = null;
    }
  }

  get context(): APIRequestContext {
    if (!this.requestContext) {
      throw new Error('ApiManager is not initialized. Call init() first.');
    }
    return this.requestContext;
  }
}
