import { Link } from '@tanstack/react-router';
import { store, money } from './catalog';
import { mixProducts } from './new-products';
// Vitrine principal: novidades misturadas aos produtos da promoção (a Linha Piscina segue em seção própria).
const poolLine = ['aquaclean', 'aquaclean2', 'robo', 'dosador'];
export function Showcase() {
 const products = mixProducts(store.products.filter(product => !poolLine.includes(product.slug)));
 return <section className="container py-8 md:py-12" id="mais-vendidos">
  <div className="mb-6 flex flex-col items-center text-center gap-2">
   <h2 className="font-display text-2xl md:text-4xl">⏰ PROMOÇÃO DE NATAL 🔥</h2>
   <span className="h-1 w-12 rounded-full bg-accent"></span>
  </div>
  <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
   {products.map(product => <Link key={product.slug} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-dark" to="/products/$slug" params={{ slug: decodeURIComponent(product.slug) }}>
    <div className="relative aspect-[4/5] overflow-hidden bg-secondary"><img alt={product.title} className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105" decoding="async" loading="lazy" width="800" height="1000" src={product.image} /></div>
    <div className="flex flex-1 flex-col gap-2 p-4">
     <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-accent md:text-base">{product.title}</h3>
     <div className="mt-auto pt-2">
      {product.compare > product.price && <div className="flex items-center gap-2"><span className="text-sm text-muted-foreground line-through md:text-base">{money(product.compare)}</span><span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">-{Math.round((1 - product.price / product.compare) * 100)}%</span></div>}
      <div className="font-display text-xl text-accent md:text-2xl">{money(product.price)}</div>
      {product.installment > 0 && <div className="mt-0.5 text-xs text-muted-foreground">ou <span className="font-semibold text-foreground">12x</span> de <span className="font-semibold text-foreground">{money(product.installment)}</span></div>}
     </div>
    </div>
   </Link>)}
  </div>
 </section>;
}
