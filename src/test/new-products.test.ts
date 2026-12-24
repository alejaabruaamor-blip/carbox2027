import { describe, it, expect } from 'vitest';
import { newProductDetails, prepareVariantPurchase } from '../components/store/new-products';
import { findProduct, cartTotal } from '../components/store/catalog';
describe('novos produtos da loja',()=>{
 it('resolve os 12 novos produtos incluindo o kit sem UPSELL',()=>{
  expect(Object.keys(newProductDetails)).toHaveLength(12);
  for(const slug of Object.keys(newProductDetails))expect(findProduct(slug)).toBeDefined();
  expect(findProduct('upsell-kit-6-copos-termicos-personalizados')?.title).toBe('KIT Completo Cadeira + 10 Copos Térmicos + Guarda - Sol Flutuante');
 });
 it('leva a opção do TreeGlow e seu preço correto para o checkout',()=>{
  const product=findProduct('treeglow')!;const variant=newProductDetails['treeglow']!.variants.find(v=>v.title==='6 Peças TreeGlow')!;
  const result=prepareVariantPurchase(product,variant,2);
  expect(result.error).toBe('');expect(result.items[0]?.personalization).toBe('6 Peças TreeGlow');
  expect(result.items[0]?.product.price).toBe(17422);expect(cartTotal(result.items)).toBe(34844);
 });
 it('leva marca e kit do PitStop sem alterar o catálogo base',()=>{
  const slug='pitstop-kit-premium-cadeira-cooler-com-copo-termico';const product=findProduct(slug)!;
  const variant=newProductDetails[slug]!.variants.find(v=>v.title==='Agrale / 2 Kit Stop')!;
  const result=prepareVariantPurchase(product,variant,1);
  expect(result.items[0]?.personalization).toBe('Agrale / 2 Kit Stop');
  expect(result.items[0]?.product.price).toBe(43789);expect(product.price).toBe(24327);
 });
 it('bloqueia opções indisponíveis e quantidades inválidas',()=>{
  const product=findProduct('treeglow')!;const variant=newProductDetails['treeglow']!.variants[0]!;
  expect(prepareVariantPurchase(product,{...variant,available:false},1).items).toEqual([]);
  expect(prepareVariantPurchase(product,undefined,1).items).toEqual([]);
  expect(prepareVariantPurchase(product,variant,0).items).toEqual([]);
 });
});
