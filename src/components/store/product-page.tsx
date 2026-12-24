import { useState } from 'react';
import { ProductReviews, RatingSummary } from './checkout-reviews';
import { ImportedHtml } from './imported-html';
import { store, money, type Product } from './catalog';
import { useStore } from './store-context';
import { VehicleCustomizer } from './vehicle-customizer';
import { emptyChoice, type VehicleChoice } from './personalization';
import { preparePurchase, purchaseDestination } from './purchase';
import { newProductDetails, prepareVariantPurchase } from './new-products';
function escape(value:string) {return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');}
export function ProductPage({product}:{product:Product}) {
 const {add,startCheckout}=useStore(); const [quantity,setQuantity]=useState(1); const [selected,setSelected]=useState(0); const [error,setError]=useState('');
 const details=newProductDetails[product.slug];
 const [variantId,setVariantId]=useState(details?.variants.find(v=>v.available)?.id??details?.variants[0]?.id??'');
 const variant=details?.variants.find(v=>v.id===variantId);
 const price=variant?.price??product.price; const compare=variant?.compare??product.compare;
 const images=product.slug==='gelacar'?store.gelacarGallery:details?.images??[product.image];
 const [choices,setChoices]=useState<VehicleChoice[]>([emptyChoice()]);
 const personalized = product.slug==='gelacar'||product.slug==='gelatruck';
 const truck=product.slug==='gelatruck';
 function changeQuantity(next:number) {setQuantity(next);setChoices(current=>Array.from({length:next},(_,index)=>current[index]??emptyChoice()));setError('');}
 const description = product.slug==='gelacar'?store.gelacarDescription:details?.description||`<p>${escape(product.title)}</p><p>Enviamos para todo o Brasil. Confira as informações de envio e trocas acima.</p>`;
 let template=store.productTemplate.replace('</h1>', '</h1><div data-product-rating=""></div>');
 if(details) template=template.replace(/<div class="mt-1\.5 text-\[14px\] font-medium text-\[#6B7280\]">[\s\S]*?<\/div>/,'');
 if(compare<=price) template=template.replace(/<div class="flex items-center gap-2" data-compare-row="">[\s\S]*?<\/div>/,'');
 const html=template.replaceAll('__TITLE__',escape(product.title)).replaceAll('__PRICE__',money(price)).replaceAll('__COMPARE__',money(compare)).replaceAll('__PCT__',`-${Math.round((1-price/compare)*100)}%`).replaceAll('__INSTALLMENT__',money(product.installment)).replaceAll('__INTRO__',product.slug==='gelacar'?'Feito pra quem tem orgulho da própria máquina e gosta de chegar na resenha com estilo e personalidade.':escape(product.title)).replaceAll('__DESCRIPTION__',description).replaceAll('__GALLERY__',`<div class="relative aspect-[4/5] w-full shrink-0 snap-center overflow-hidden bg-white"><img src="${product.image}" alt="${escape(product.title)}" class="h-full w-full object-contain" width="1024" height="1280" fetchpriority="high"/></div>`).replaceAll('__CUSTOMIZER__','');
 function buy(buyNow:boolean) {const purchase=details?prepareVariantPurchase(product,variant,quantity):preparePurchase(product,quantity,choices);setError(purchase.error);if(purchase.error)return;if(purchaseDestination(buyNow)==='checkout')startCheckout(purchase.items);else purchase.items.forEach(item=>add(item.product,item.quantity,item.personalization));}
 return <><div onClick={event=>{if(event.target instanceof Element){const button=event.target.closest('[data-buy-now],[data-add-to-cart]');if(button)buy(button.hasAttribute('data-buy-now'));}}}><ImportedHtml html={html} rating={<RatingSummary slug={product.slug} link/>} gallery={<div className="store-gallery"><img className="store-gallery-main" src={images[selected]??product.image} alt={product.title} width="1024" height="1280" fetchPriority="high"/>{images.length>1&&<div className="store-gallery-thumbs">{images.map((image,index)=><button key={image} aria-label={`Ver imagem ${index+1}`} aria-pressed={selected===index} onClick={()=>setSelected(index)}><img src={image} alt="" width="80" height="100" loading="lazy"/></button>)}</div>}</div>} customizer={<div className="store-options">{personalized&&<VehicleCustomizer truck={truck} choices={choices} onChange={next=>{setChoices(next);setError('');}}/>}{details&&!(details.variants.length===1&&details.variants[0]?.title==='Default Title')&&<label>Escolha sua opção<select className="store-variant-select" value={variantId} onChange={event=>{const next=details.variants.find(v=>v.id===event.target.value);setVariantId(event.target.value);setSelected(Math.max(0,images.indexOf(next?.image??product.image)));setError('');}}>{details.variants.map(v=><option value={v.id} key={v.id} disabled={!v.available}>{v.title}{v.available?'':' — Indisponível'}</option>)}</select></label>}<label>Quantidade<div className="store-quantity"><button aria-label="Diminuir quantidade" disabled={quantity===1} onClick={()=>changeQuantity(quantity-1)}>−</button><output>{quantity}</output><button aria-label="Aumentar quantidade" onClick={()=>changeQuantity(quantity+1)}>+</button></div></label>{error&&<p className="store-error" role="alert">{error}</p>}</div>}/></div><ProductReviews product={product}/><ImportedHtml html={store.productBottom}/></>;
}
