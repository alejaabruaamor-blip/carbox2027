import importedReviews from './product-reviews.json';
import type { CartItem } from './catalog';

type Review = { author: string; text: string; rating: number };
type ReviewSource = { sourceUrl: string; reviews: Review[] };
const reviewsByProduct: Record<string, ReviewSource> = importedReviews;
function normalizeSlug(slug: string) {
 try { return decodeURIComponent(slug); } catch { return slug; }
}
export function checkoutReviewGroups(items: CartItem[]) {
 const seen = new Set<string>();
 return items.flatMap(({ product }) => {
  const slug = normalizeSlug(product.slug);
  if (seen.has(slug)) return [];
  seen.add(slug);
  const source = Object.entries(reviewsByProduct).find(([key]) => normalizeSlug(key) === slug)?.[1];
  return source?.reviews.length ? [{ product, ...source }] : [];
 });
}
function ReviewCard({ review }: { review: Review }) {
 return <article className="checkout-review-card">
  <div className="checkout-review-stars" aria-label={`${review.rating} de 5 estrelas`}><span aria-hidden="true">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span></div>
  <blockquote>{review.text}</blockquote><p className="checkout-review-author">{review.author}</p>
 </article>;
}
export function CheckoutReviews({ items }: { items: CartItem[] }) {
 const groups = checkoutReviewGroups(items);
 if (!groups.length) return null;
 return <section className="checkout-reviews" aria-label="Avaliações dos produtos do pedido">
  <h2>Quem comprou, conta</h2><p className="checkout-review-intro">Depoimentos publicados nas páginas originais dos produtos.</p>
  {groups.map(group => <div className="checkout-review-group" key={group.product.slug}>
   <h3>{group.product.title}</h3>
   {group.reviews.slice(0, 3).map((review, index) => <ReviewCard key={index} review={review}/>)}
   {group.reviews.length > 3 && <details className="checkout-review-more"><summary>Ver mais {group.reviews.length - 3} depoimentos</summary>{group.reviews.slice(3).map((review, index) => <ReviewCard key={index} review={review}/>)}</details>}
   <a className="checkout-review-source" href={`${group.sourceUrl}#bk-reviews-section`} target="_blank" rel="noopener noreferrer">Ver avaliações na página original ↗</a>
  </div>)}
 </section>;
}
