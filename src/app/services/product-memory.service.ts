import { faker } from '@faker-js/faker';

import { Product } from '../models/product.model';
import { CreateProductDto, UpdateProductDto } from '../dtos/product.dto';
import { ProductService } from '../models/product-service.model';

export class ProductMemoryService implements ProductService {

  private products: Product[] = [];

  getAll() {
    return this.products;
  }

  create(data: CreateProductDto): Product {
    const newProduct = {
      ...data,
      id: faker.number.int(),
      title: faker.commerce.department(),
      slug: faker.image.url(),
      price: faker.number.int(),
      description: faker.commerce.department(),
      images: [faker.image.url(), faker.image.url()],
      createdAt: faker.date.recent(),
      updatedAt: faker.date.recent(),
      category: {
        id: data.categoryId,
        name: faker.commerce.department(),
        slug: faker.image.url(),
        image: faker.image.url(),
        createdAt: faker.date.recent(),
        updatedAt: faker.date.recent(),
      }
    }
    return this.add(newProduct);
  }

  add(product: Product) {
    this.products.push(product);
    return product;
  }

  // update(id: Product['id'], changes: UpdateProductDto ): Product {
  //   const index = this.products.findIndex(item => item.id === id);
  //   const prevData = this.products[index];
  //   this.products[index] = {
  //     ...prevData,
  //     ...changes
  //   }
  //   return this.products[index];
  // }

  update(id: Product['id'], changes: UpdateProductDto ): Product {
    const index = this.products.findIndex(item => item.id === id);
    const prevData = this.products[index];
    const updatedProduct = {
      ...prevData,
      ...changes
    } as Product;
    this.products[index] = updatedProduct;
    return updatedProduct;
  }

  // delete (id: number) {
  //   const getIndexOfProduct = (id: Category['id']) =>
  //     this.products.findIndex(item => item.id === id);
    
  //   const index: number = getIndexOfProduct(id);

  //   this.products.splice(index, 1);
  //   console.log(this.products);
  // };

  findOne(id: Product['id']) {
    return this.products.find(item => item.id === id)
  }

}