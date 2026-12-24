import parse, { domToReact, Element, type DOMNode, attributesToProps, type HTMLReactParserOptions } from 'html-react-parser';
import { Link } from '@tanstack/react-router';
import type { ReactNode, MouseEvent } from 'react';
import { useStore } from './store-context';
export function ImportedHtml({html,customizer,gallery,rating,highlights}: {html:string;customizer?:ReactNode;gallery?:ReactNode;rating?:ReactNode;highlights?:ReactNode}) {
 const {openCart,openMenu,items,ready} = useStore();
 const options: HTMLReactParserOptions = {replace(node) {
  if (!(node instanceof Element)) return;
  const a = node.attribs;
  if (node.name === 'img') { const props=attributesToProps(a); delete props['fetchpriority']; return <img {...props} fetchPriority={a['fetchpriority'] === 'high' ? 'high' : a['fetchpriority'] === 'low' ? 'low' : 'auto'} />; }
  if (a['id'] === 'mais-vendidos' && highlights) return <>{highlights}<section {...attributesToProps(a)}>{domToReact(node.children as DOMNode[], options)}</section></>;
  if (a['data-product-rating'] !== undefined) return <>{rating}</>;
  if (a['data-gallery-track'] !== undefined && gallery) return <>{gallery}</>;
  if (a['data-customizer'] !== undefined) return <>{customizer}</>;
  if (a['data-cart-count'] !== undefined) return <span className={a['class']} hidden={!items.length}>{items.reduce((sum,i)=>sum+i.quantity,0)}</span>;
  if (a['data-sheet-open'] !== undefined) return <button aria-label={a['aria-label']} className={a['class']} onClick={a['data-sheet-open']==='menu-sheet'?openMenu:openCart} data-ready={ready}>{domToReact(node.children as DOMNode[], options)}</button>;
  if (node.name === 'a' && a['href']?.startsWith('/')) {
   const href=a['href']; const [path,hash] = href.split('#'); const children=domToReact(node.children as DOMNode[],options); const props={className:a['class']??'', 'aria-label':a['aria-label']??undefined};
   if (path?.startsWith('/products/')) return <Link {...props} to="/products/$slug" params={{slug:decodeURIComponent(path.slice(10))}}>{children}</Link>;
   if (path==='/collections/all') return <Link {...props} to="/collections/all">{children}</Link>;
   if (path?.startsWith('/pages/')) return <Link {...props} to="/pages/$slug" params={{slug:path.slice(7)}} {...(hash?{hash}:{})}>{children}</Link>;
   if (path==='/cart') return <button className={a['class']} onClick={openCart}>{children}</button>;
   return <Link {...props} to="/" {...(hash?{hash}:{})}>{children}</Link>;
  }
  return;
 }};
 function handleClick(event: MouseEvent<HTMLDivElement>) {
  if (!(event.target instanceof HTMLElement || event.target instanceof SVGElement)) return;
  const trigger=event.target.closest('[data-accordion-trigger]');
  if (trigger) { const content=trigger.closest('[data-accordion-item]')?.querySelector<HTMLElement>('[data-accordion-content]'); if(content){content.hidden=!content.hidden;trigger.setAttribute('aria-expanded',String(!content.hidden));trigger.setAttribute('data-state',content.hidden?'closed':'open');content.setAttribute('data-state',content.hidden?'closed':'open');} }
  const hero=event.target.closest('[data-hero-dot]'); if(hero){ const track=hero.closest('[data-hero]')?.querySelector<HTMLElement>('[data-hero-track]'); if(track) track.scrollTo({left:Number(hero.getAttribute('data-hero-dot'))*track.clientWidth,behavior:'smooth'}); }
 }
 return <div onClick={handleClick}>{parse(html,options)}</div>;
}
