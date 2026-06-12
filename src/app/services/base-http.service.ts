import axios from 'axios';
import { Category } from './../models/category.model'
import { Product } from '../models/product.model';
import { UpdateProductDto } from '../dtos/product.dto';

export class BaseHttpService<TypeClass> {

  // data: TypeClass[] = [];

  constructor(
    protected url: string
  ) {}

  async getAll() {
    const { data } = await axios.get<TypeClass[]>(this.url);
    return data;
  }

  async update<ID, DTO>(id: ID, changes: DTO) {
    const { data } = await axios.put(`${this.url}/${id}`, changes);
    return data.data;
  }

}

// const service1 = new BaseHttpService<string>();
// service1.getAll();

// const service2 = new BaseHttpService<number>();
// service2.getAll();

// const service3 = new BaseHttpService<Category>();
// service3.getAll();

(async () => {

  // const url1 = 'https://api.escuelajs.co/api/v1/products';
  // const productService = new BaseHttpService<Product>(url1);

  // const rta1 = await productService.getAll();
  // console.log('products', rta1.length);

  // const url2 = 'https://api.escuelajs.co/api/v1/categories';
  // const categoryService = new BaseHttpService<Category>(url2);

  // const rta2 = await categoryService.getAll();
  // console.log('categories', rta2.length);


  const url1 = 'https://api.escuelajs.co/api/v1/products';
  const productService = new BaseHttpService<Product>(url1);

  const rta1 = await productService.getAll();
  console.log('products', rta1.length);

  productService.update<Product['id'], UpdateProductDto>(1, {
    title: 'asa',
    
  });

})();