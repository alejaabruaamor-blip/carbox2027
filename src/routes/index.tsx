import { createFileRoute } from '@tanstack/react-router';
import { ImportedHtml } from '@/components/store/imported-html';
import { store, pageHead } from '@/components/store/catalog';
import { ProductCard } from '@/components/store/product-card';
import { newProductDetails } from '@/components/store/new-products';
export const Route = createFileRoute('/')({head:()=>pageHead('CARBOX BRASIL','Conheça os produtos e ofertas da CARBOX BRASIL.'),component:Index});
function Index(){return <><ImportedHtml html={store.home}/><section className="container py-8" aria-label="Novidades"><h2 className="store-heading">Novidades na loja</h2><div className="store-catalog">{store.products.filter(product=>newProductDetails[product.slug]).map(product=><ProductCard key={product.slug} product={product}/>)}</div></section></>;}
