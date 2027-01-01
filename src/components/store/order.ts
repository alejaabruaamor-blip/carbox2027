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
