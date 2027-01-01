import type { CartItem } from './catalog';

// Pedido guardado só no navegador do cliente. Não há banco nem confirmação de pagamento ainda.
export const ORDER_KEY = 'carbox-pedido';
export type OrderForm = Partial<Record<'nome'|'email'|'cpf'|'telefone'|'cep'|'rua'|'numero'|'bairro'|'complemento'|'cidade'|'uf', string>>;

export function maskCpf(cpf = '') {
 const digits = cpf.replace(/\D/g, '');
 return digits.length === 11 ? `***.${digits.slice(3, 6)}.${digits.slice(6, 9)}-**` : '';
}

export function buildOrder(form: OrderForm, items: CartItem[], method: 'pix'|'card', now = new Date()) {
 const { cpf, ...customer } = form;
 const random = crypto.getRandomValues(new Uint32Array(2));
 return {
  code: 'CB' + [...random].map(n => String(n % 100000).padStart(5, '0')).join(''),
  createdAt: now.toISOString(),
  method: method === 'pix' ? 'PIX' : 'Cartão',
  customer: { ...customer, cpf: maskCpf(cpf) },
  items: items.map(({ product, quantity, personalization }) => ({ name: product.title, image: product.image, price: product.price, quantity, variant: personalization ?? '' })),
 };
}

// Preenche o checkout da Shopify com o que o cliente já digitou aqui.
export function withShopifyPrefill(checkoutUrl: string, form: OrderForm) {
 const url = new URL(checkoutUrl);
 const [first = '', ...rest] = (form.nome ?? '').trim().split(/\s+/);
 const fields: [string, string|undefined][] = [
  ['checkout[email]', form.email],
  ['checkout[shipping_address][first_name]', first],
  ['checkout[shipping_address][last_name]', rest.join(' ')],
  ['checkout[shipping_address][address1]', [form.rua, form.numero].filter(Boolean).join(', ')],
  ['checkout[shipping_address][address2]', [form.complemento, form.bairro].filter(Boolean).join(' - ')],
  ['checkout[shipping_address][city]', form.cidade],
  ['checkout[shipping_address][province]', form.uf?.toUpperCase()],
  ['checkout[shipping_address][zip]', form.cep],
  ['checkout[shipping_address][phone]', form.telefone],
 ];
 for (const [key, value] of fields) if (value?.trim()) url.searchParams.set(key, value.trim());
 return url.toString();
}
