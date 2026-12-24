import { describe, expect, it } from 'vitest';
import { checkoutReviewGroups, productReviewSummary } from '../components/store/checkout-reviews';
import { findProduct, type CartItem } from '../components/store/catalog';
const item = (slug: string): CartItem => ({ product: findProduct(slug)!, quantity: 1, personalization: '' });
describe('depoimentos do checkout', () => {
 it('mostra somente as avaliações do produto selecionado', () => {
  const groups = checkoutReviewGroups([item('gelacar')]);
  expect(groups).toHaveLength(1);
  expect(groups[0]?.sourceUrl).toBe('https://carboxbrasil.com/products/gelacar');
  expect(groups[0]?.reviews[0]?.author).toBe('Khayllane.teixera');
  expect(groups[0]?.reviews.some(review => review.author === 'Bira Almada')).toBe(false);
 });
 it('mantém separados os depoimentos de um pedido com vários produtos', () => {
  expect(checkoutReviewGroups([item('gelacar'), item('gelatruck')]).map(group => group.product.slug)).toEqual(['gelacar', 'gelatruck']);
 });
 it('não repete avaliações quando há personalizações do mesmo produto', () => {
  expect(checkoutReviewGroups([item('gelacar'), { ...item('gelacar'), personalization: 'Outro carro' }])).toHaveLength(1);
 });
 it('não inventa depoimentos para produtos sem avaliações', () => {
  expect(checkoutReviewGroups([item('robo'), item('dosador')])).toEqual([]);
 });
 it('reconhece o slug codificado e decodificado da Ninoca', () => {
  const encoded = 'ninoca%E2%84%A2-cama-infantil-dobravel-e-portatil-2-em-1-travesseiro-de-brinde';
  const selected = item(encoded);
  expect(checkoutReviewGroups([{ ...selected, product: { ...selected.product, slug: decodeURIComponent(encoded) } }])[0]?.reviews).toHaveLength(12);
 });
});

describe('estrelas reais dos produtos', () => {
 it('calcula a nota somente com os depoimentos do próprio produto', () => {
  const group = checkoutReviewGroups([item('gelacar')])[0]!;
  expect(productReviewSummary('gelacar')).toEqual({ count: 12, rating: group.reviews.reduce((sum, review) => sum + review.rating, 0) / 12 });
 });
 it('não mostra estrelas ou contagem inventadas para produtos sem depoimentos', () => {
  expect(productReviewSummary('robo')).toBeNull();
  expect(productReviewSummary('treeglow')).toBeNull();
 });
});

describe('fotos originais dos depoimentos', () => {
 it('mantém a foto da Khayllane no seu depoimento do GelaCar', () => {
  const review = checkoutReviewGroups([item('gelacar')])[0]!.reviews[0]!;
  expect(review.author).toBe('Khayllane.teixera');
  expect(review.images).toEqual(['https://bk-reviews.b-cdn.net/media/bjwdf1-7h.myshopify.com/reviews/images/c13015ca-990a-4b6a-b4e4-29b5fd6e2fd5.jpg']);
 });
 it('não copia as fotos do GelaCar para depoimentos de outro produto', () => {
  const group = checkoutReviewGroups([item('gelatruck')])[0]!;
  expect(group.reviews.every(review => !review.images?.length)).toBe(true);
 });
});
