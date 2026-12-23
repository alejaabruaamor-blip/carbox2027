import { createFileRoute, notFound, Link } from '@tanstack/react-router';
import { findProduct, pageHead } from '@/components/store/catalog';
import { ProductPage } from '@/components/store/product-page';
export const Route=createFileRoute('/products/$slug')({loader:({params})=>{const product=findProduct(params.slug);if(!product)throw notFound();return product;},head:({loaderData})=>pageHead(loaderData?`${loaderData.title} | CARBOX BRASIL`:'Produto | CARBOX BRASIL',loaderData?.title??'Conheça os produtos da CARBOX BRASIL.'),component:Product,errorComponent:()=> <div className="store-empty">Não foi possível abrir este produto. Tente novamente.</div>,notFoundComponent:()=> <div className="store-empty"><h1>Produto não encontrado</h1><Link to="/collections/all">Ver todos os produtos</Link></div>});
function Product(){const product=Route.useLoaderData();return <ProductPage key={product.slug} product={product}/>;}
