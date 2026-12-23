import { CartItems } from '../models/cartitems';
import { Product } from '../models/product';
import { CartService } from './cart.service';

describe('CartService', () => {
  let service: CartService;

  const product: Product = {
    productId: 1,
    categoryId: 2,
    productName: 'Tea',
    unitsInStock: 8,
    unitPrice: 3.5
  };

  beforeEach(() => {
    CartItems.length = 0;
    service = new CartService();
  });

  it('adds a product to an empty cart', () => {
    service.addToCart(product);

    expect(service.list().length).toBe(1);
    expect(service.list()[0].product).toBe(product);
    expect(service.list()[0].quantity).toBe(1);
  });

  it('increments quantity instead of adding a duplicate product', () => {
    service.addToCart(product);
    service.addToCart({ ...product });

    expect(service.list().length).toBe(1);
    expect(service.list()[0].quantity).toBe(2);
  });

  it('removes the product with the matching id and safely ignores missing products', () => {
    service.addToCart(product);
    service.removeFromCart({ ...product, productId: 99 });
    expect(service.list().length).toBe(1);

    service.removeFromCart({ ...product });

    expect(service.list().length).toBe(0);
  });
});
