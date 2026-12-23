import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { Link, useRouterState, useNavigate } from '@tanstack/react-router';
import { Sheet, SheetContent, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { cartTotal, money, type CartItem, type Product } from './catalog';
const Context = createContext<{items: CartItem[]; checkoutItems:CartItem[]; startCheckout:(items:CartItem[])=>void; updateCheckoutQuantity:(index:number,quantity:number)=>void; add: (product: Product, quantity: number, personalization: string) => void; openCart: () => void; openMenu: () => void; ready: boolean} | null>(null);
export function useStore() { const value = useContext(Context); if (!value) throw new Error('Store provider missing'); return value; }
export function StoreProvider({children}: {children: ReactNode}) {
 const [items,setItems] = useState<CartItem[]>([]); const [cart,setCart] = useState(false); const [menu,setMenu] = useState(false); const [ready,setReady] = useState(false);
 const path = useRouterState({select: s => s.location.pathname});
 const navigate=useNavigate();
 const [checkoutItems,setCheckoutItems]=useState<CartItem[]>([]);
 function startCheckout(selection:CartItem[]) {if(!selection.length)return;setCheckoutItems(selection.map(item=>({...item})));setCart(false);void navigate({to:'/checkout'});}
 function updateCheckoutQuantity(index:number,quantity:number) {if(!Number.isInteger(quantity)||quantity<1)return;setCheckoutItems(current=>current.map((item,i)=>i===index?{...item,quantity}:item));}
 useEffect(() => {setReady(true)}, []);
 useEffect(() => {setMenu(false)}, [path]);
 function add(product: Product, quantity: number, personalization: string) {
  setItems(current => { const existing = current.find(i => i.product.slug === product.slug && i.personalization === personalization); return existing ? current.map(i => i === existing ? {...i, quantity: i.quantity + quantity} : i) : [...current, {product,quantity,personalization}]; }); setCart(true);
 }
 return <Context.Provider value={{items,checkoutItems,startCheckout,updateCheckoutQuantity,add,openCart:()=>setCart(true),openMenu:()=>setMenu(true),ready}}>{children}
 <Sheet open={menu} onOpenChange={setMenu}><SheetContent side="left" className="store-panel"><SheetTitle>CARBOX BRASIL</SheetTitle><SheetDescription>Encontre seu próximo favorito</SheetDescription><nav className="store-menu"><Link to="/">Início</Link><Link to="/" hash="mais-vendidos">Mais Vendidos</Link><Link to="/collections/all">Todos os Produtos</Link><Link to="/pages/$slug" params={{slug:"rastreio"}}>Rastrear meu pedido</Link><a href="mailto:Suporte@carboxbrasil.com">Fale conosco</a></nav></SheetContent></Sheet>
 <Sheet open={cart} onOpenChange={setCart}><SheetContent className="store-panel"><SheetTitle>Seu carrinho</SheetTitle><SheetDescription>{items.length ? 'Seus produtos selecionados' : 'Seu carrinho está vazio por enquanto'}</SheetDescription>
 <div className="store-cart-items">{items.map((item,index)=><div className="store-cart-item" key={item.product.slug+item.personalization}><img src={item.product.image} alt={item.product.title} width="80" height="100"/><div><strong>{item.product.title}</strong>{item.personalization && <p>{item.personalization}</p>}<p>{money(item.product.price)}</p><div className="store-quantity"><button aria-label={`Diminuir quantidade de ${item.product.title}`} disabled={item.quantity===1} onClick={()=>setItems(current=>current.map((i,n)=>n===index?{...i,quantity:i.quantity-1}:i))}>−</button><span>{item.quantity}</span><button aria-label={`Aumentar quantidade de ${item.product.title}`} onClick={()=>setItems(current=>current.map((i,n)=>n===index?{...i,quantity:i.quantity+1}:i))}>+</button><button className="store-remove" onClick={()=>setItems(current=>current.filter((_,n)=>n!==index))}>Remover</button></div></div></div>)}</div>
 {items.length>0 && <div className="store-cart-summary"><p>Subtotal <strong>{money(cartTotal(items))}</strong></p><button className="store-primary" onClick={()=>startCheckout(items)}>Finalizar pedido</button><p className="store-notice" role="status">Confira seus dados no checkout. A cobrança ainda não está conectada nesta prévia.</p></div>}<button className="store-secondary" onClick={()=>setCart(false)}>Continuar comprando</button>
 </SheetContent></Sheet>
 </Context.Provider>;
}
