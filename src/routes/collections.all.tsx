import { createFileRoute } from '@tanstack/react-router';
import { store,pageHead } from '@/components/store/catalog';
import { ProductCard } from '@/components/store/product-card';
import { newProductDetails } from '@/components/store/new-products';
export const Route=createFileRoute('/collections/all')({head:()=>pageHead('Todos os produtos | CARBOX BRASIL','Explore todos os produtos da CARBOX BRASIL.'),component:Catalog});
function Catalog(){return <main className="container py-8"><h1 className="store-heading">Todos os produtos</h1><div className="store-catalog">{[...store.products].sort((a,b)=>Number(b.slug in newProductDetails)-Number(a.slug in newProductDetails)).map((p,i)=><ProductCard key={p.slug} product={p} eager={i===0}/>)}</div></main>}
