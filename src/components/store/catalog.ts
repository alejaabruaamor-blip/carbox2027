import imported from './imported-store.json';
export const store = imported;
export type Product = (typeof store.products)[number];
export type CartItem = { product: Product; quantity: number; personalization: string };
export const money = (cents: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);
// Parcela de 12x na mesma proporção usada nos primeiros produtos da loja.
export const installment12 = (cents: number) => Math.round(cents * 0.115825);
export const findProduct = (slug: string) => store.products.find(p => decodeURIComponent(p.slug) === decodeURIComponent(slug));
export const cartTotal = (items: CartItem[]) => items.reduce((total, item) => total + item.product.price * item.quantity, 0);
export function pageHead(title: string, description: string) {
 return { meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
