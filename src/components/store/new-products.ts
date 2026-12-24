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
