import { APIRequestContext } from '@playwright/test';

export class BaseService {
  protected request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }
}
