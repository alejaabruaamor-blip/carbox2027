import { describe, expect, it } from 'vitest';
import { buildOrder, maskCpf, withShopifyPrefill } from '@/components/store/order';

describe('pedido', () => {
 it('nunca guarda o CPF completo', () => {
  expect(maskCpf('123.456.789-09')).toBe('***.456.789-**');
  expect(JSON.stringify(buildOrder({ cpf: '12345678909' }, [], 'pix'))).not.toContain('12345678909');
 });
 it('leva os dados digitados para a Shopify', () => {
  const url = new URL(withShopifyPrefill('https://x.myshopify.com/cart/1:1?note=a', { nome: 'Ana Lima Souza', email: 'a@b.com', cidade: 'Santos' }));
  expect(url.searchParams.get('note')).toBe('a');
  expect(url.searchParams.get('checkout[email]')).toBe('a@b.com');
  expect(url.searchParams.get('checkout[shipping_address][last_name]')).toBe('Lima Souza');
  expect(url.searchParams.has('checkout[shipping_address][zip]')).toBe(false);
 });
});
