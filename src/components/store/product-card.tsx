import { RatingSummary } from './checkout-reviews';
import { Link } from '@tanstack/react-router';
import { money, type Product } from './catalog';
export function ProductCard({ product, eager=false }: { product: Product; eager?: boolean }) {
 return <Link className="store-card" to="/products/$slug" params={{slug:decodeURIComponent(product.slug)}}><img src={product.image} alt={product.title} width="800" height="1000" loading={eager?'eager':'lazy'} fetchPriority={eager?'high':'auto'}/><div><h2>{product.title}</h2><RatingSummary slug={product.slug}/>{product.compare>product.price&&<del>{money(product.compare)}</del>}<strong>{money(product.price)}</strong>{product.installment>0&&<p>ou 12x de {money(product.installment)}</p>}</div></Link>;
}
