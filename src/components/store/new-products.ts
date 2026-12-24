import imported from './new-product-details.json';
import type { Product, CartItem } from './catalog';
export type ProductVariant = { id: string; title: string; price: number; compare: number; available: boolean; image: string };
type Details = { description: string; images: string[]; variants: ProductVariant[] };
export const newProductDetails: Record<string, Details> = imported;
export function prepareVariantPurchase(product: Product, variant: ProductVariant | undefined, quantity: number): { items: CartItem[]; error: string } {
 if (!variant?.available) return { items: [], error: 'Esta opção está indisponível. Escolha outra opção para continuar.' };
 if (!Number.isInteger(quantity) || quantity < 1) return { items: [], error: 'Escolha uma quantidade válida.' };
 return { items: [{ product: { ...product, price: variant.price, compare: Math.max(variant.price, variant.compare), image: variant.image }, quantity, personalization: variant.title === 'Default Title' ? '' : variant.title }], error: '' };
}
// Intercala novidades e demais produtos, começando por uma novidade.
export function mixProducts(products: Product[]): Product[] {
 const news = products.filter(product => newProductDetails[product.slug]);
 const others = products.filter(product => !newProductDetails[product.slug]);
 return Array.from({ length: Math.max(news.length, others.length) }, (_, i) => [news[i], others[i]]).flat().filter((product): product is Product => !!product);
}
