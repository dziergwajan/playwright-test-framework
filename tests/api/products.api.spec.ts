import { test, expect } from '../../fixtures/baseTest';

test.describe('Products API', () => {

  test('Fetch all products', async ({ api }) => {
    const response = await api.product.getAllProducts();
    
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.data).toBeDefined();
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.total).toBeDefined();
  });

  test('Fetch individual product by ID', async ({ api }) => {
    const product = await api.product.getFirstInStockProduct();
    
    const response = await api.product.getProductById(product.id);
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.id).toBe(product.id);
    expect(body.name).toBe(product.name);
    expect(body.price).toBeGreaterThan(0);
  });
});
