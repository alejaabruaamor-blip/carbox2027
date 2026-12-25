import type { CartItem } from './catalog';
import variantsByProduct from './shopify-variant-map.json';

type ShopifyVariant = { id: string; title: string };
const variantMap = variantsByProduct as Record<string, ShopifyVariant[]>;

export function createShopifyCheckoutUrl(items: CartItem[]): string {
  if (!items.length) throw new Error('Seu carrinho está vazio.');

  const lines = items.map((item) => {
    const variants = variantMap[item.product.slug] ?? [];
    const variant =
      variants.find((candidate) => candidate.title === item.personalization) ??
      variants.find((candidate) => candidate.title === 'Default Title') ??
      (variants.length === 1 ? variants[0] : undefined);

    if (!variant) {
      throw new Error(`Não encontramos a opção selecionada de "${item.product.title}" na Shopify. Volte ao produto e escolha a opção novamente.`);
    }
    if (!Number.isInteger(item.quantity) || item.quantity < 1) {
      throw new Error('A quantidade de um dos produtos é inválida.');
    }
    return { id: variant.id, quantity: item.quantity, title: item.product.title, personalization: item.personalization };
  });

  const path = lines.map((line) => `${line.id}:${line.quantity}`).join(',');
  const notes = lines
    .filter((line) => line.personalization)
    .map((line) => `${line.title}: ${line.personalization}`);
  const query = notes.length ? `?note=${encodeURIComponent(`Personalizações do pedido:\n${notes.join('\n')}`)}` : '';

  return `https://67nhcw-m3.myshopify.com/cart/${path}${query}`;
}
