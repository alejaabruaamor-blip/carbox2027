import {describe,it,expect} from 'vitest';
import {store,findProduct,cartTotal} from '@/components/store/catalog';
describe('Imported product model',()=>{
 it('resolves every original product link',()=>{expect(store.products).toHaveLength(27);for(const product of store.products)expect(findProduct(decodeURIComponent(product.slug))).toEqual(product)});
 it('preserves the GelaCar price from the uploaded store',()=>{expect(findProduct('gelacar')?.price).toBe(9990)});
 it('calculates the subtotal using each product and its quantity',()=>{const car=findProduct('gelacar');const truck=findProduct('gelatruck');if(!car||!truck)throw new Error('Missing original products');expect(cartTotal([{product:car,quantity:2,personalization:''},{product:truck,quantity:1,personalization:''}])).toBe(31970)});
});
