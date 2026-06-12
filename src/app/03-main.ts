import  { ProductHttpService } from './services/product-http.service'

(async () => {

  try {

    const productService = new ProductHttpService();

    console.log('--'.repeat(10));
    console.log('getAll');
    const products = await productService.getAll();
    console.log(products.length);
    console.log(products.map(item => item.price));

    const productId = products[0]?.id
    console.log('--'.repeat(10));
    console.log('update');
    await productService.update(14, {
      price: 1000,
      title: 'new title',
      description: 'new description',
      images: ['http://test.com']
    });

    console.log('--'.repeat(10));
    console.log('findOne');
    if (productId == null) {
      console.log('No productId available');
    } else {
      const product = await productService.findOne(productId);
      console.log(product);
    }

  } catch (error) {
    console.error(error);
  }

})();