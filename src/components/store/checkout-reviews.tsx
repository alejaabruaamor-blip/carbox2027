import importedReviews from './product-reviews.json';
import type { CartItem, Product } from './catalog';

type Review = { author: string; text: string; rating: number; images?: string[] };
type ReviewSource = { sourceUrl: string; reviews: Review[] };
const reviewsByProduct: Record<string, ReviewSource> = importedReviews;
function normalizeSlug(slug: string) {
 try { return decodeURIComponent(slug); } catch { return slug; }
}
export function productReviewSource(slug: string) {
 return Object.entries(reviewsByProduct).find(([key]) => normalizeSlug(key) === normalizeSlug(slug))?.[1];
}
export function productReviewSummary(slug: string) {
 const reviews = productReviewSource(slug)?.reviews ?? [];
 return reviews.length ? { count: reviews.length, rating: reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length } : null;
}
export function RatingSummary({ slug, link = false }: { slug: string; link?: boolean }) {
 const summary = productReviewSummary(slug);
 if (!summary) return null;
 const content = <><span className="checkout-review-stars" aria-label={`${summary.rating.toFixed(1).replace('.', ',')} de 5 estrelas`}><span aria-hidden="true">{'★'.repeat(Math.round(summary.rating))}{'☆'.repeat(5 - Math.round(summary.rating))}</span></span><span>{summary.rating.toFixed(1).replace('.', ',')} · {summary.count} avaliações</span></>;
 return link ? <a className="store-rating-summary" href="#avaliacoes-produto">{content}</a> : <div className="store-rating-summary">{content}</div>;
}
export function checkoutReviewGroups(items: CartItem[]) {
 const seen = new Set<string>();
 return items.flatMap(({ product }) => {
  const slug = normalizeSlug(product.slug);
  if (seen.has(slug)) return [];
  seen.add(slug);
  const source = productReviewSource(slug);
  return source?.reviews.length ? [{ product, ...source }] : [];
 });
}
function ReviewCard({ review }: { review: Review }) {
 return <article className="checkout-review-card">
  {!!review.images?.length && <div className="checkout-review-photos">{review.images.map((image, index) => <a key={image} href={image} target="_blank" rel="noopener noreferrer" aria-label={`Abrir foto ${index + 1} do depoimento de ${review.author}`}><img src={image} alt={`Foto ${index + 1} do depoimento de ${review.author}`} loading="lazy" decoding="async" width="400" height="300"/></a>)}</div>}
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
   <h3>{group.product.title}</h3><RatingSummary slug={group.product.slug}/>
   {group.reviews.slice(0, 3).map((review, index) => <ReviewCard key={index} review={review}/>)}
   {group.reviews.length > 3 && <details className="checkout-review-more"><summary>Ver mais {group.reviews.length - 3} depoimentos</summary>{group.reviews.slice(3).map((review, index) => <ReviewCard key={index} review={review}/>)}</details>}
   <a className="checkout-review-source" href={`${group.sourceUrl}#bk-reviews-section`} target="_blank" rel="noopener noreferrer">Ver avaliações na página original ↗</a>
  </div>)}
 </section>;
}

export function ProductReviews({ product }: { product: Product }) {
 const source = productReviewSource(product.slug);
 return <section id="avaliacoes-produto" className="store-product-reviews checkout-reviews" aria-label="Avaliações do produto">
  <h2>Avaliações de clientes</h2>
  {!source?.reviews.length ? <p>Ainda não há avaliações publicadas para este produto na página original.</p> : <>
   <RatingSummary slug={product.slug}/>
   <p className="checkout-review-intro">Depoimentos publicados na página original deste produto.</p>
   <div className="store-product-review-grid">{source.reviews.slice(0, 3).map((review, index) => <ReviewCard key={index} review={review}/>)}</div>
   {source.reviews.length > 3 && <details className="checkout-review-more"><summary>Ver mais {source.reviews.length - 3} depoimentos</summary><div className="store-product-review-grid">{source.reviews.slice(3).map((review, index) => <ReviewCard key={index} review={review}/>)}</div></details>}
   <a className="checkout-review-source" href={`${source.sourceUrl}#bk-reviews-section`} target="_blank" rel="noopener noreferrer">Ver avaliações na página original ↗</a>
  </>}
 </section>;
}
