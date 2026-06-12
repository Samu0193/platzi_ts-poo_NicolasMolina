import { ProductMemoryService } from "./services/product-memory.service";

const productService = new ProductMemoryService();

productService.create({
  title: 'Producto 1',
  slug: 'producto_1',
  price: 100,
  description: 'bla bla bla',
  images: [],
  createdAt: new Date(),
  updatedAt: new Date(),
  categoryId: 12,
});

const products = productService.getAll();
console.log(products);

const firstProduct = products[0];
if (!firstProduct) {
  throw new Error('No products found');
}
const productId = firstProduct.id;

productService.update(productId, {
  title: 'cambiar nombre',
});

const rta = productService.findOne(productId);
console.log(rta);