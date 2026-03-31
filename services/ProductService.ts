import { BaseService } from './BaseService';

export class ProductService extends BaseService {

  async getAllProducts() {
    return await this.request.get('/products');
  }

  async getProductById(productId: string) {
    return await this.request.get(`/products/${productId}`);
  }

  async getFirstInStockProduct() {
    const response = await this.getAllProducts();
    const body = await response.json();
    
    const inStock = body.data.find((p: any) => p.in_stock === true);
    if (!inStock) {
      throw new Error('No in-stock products found');
    }
    
    return inStock;
  }
}
