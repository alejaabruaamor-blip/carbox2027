import { useState, type FormEvent, type InputHTMLAttributes } from 'react';
import { Link } from '@tanstack/react-router';
import { LockKeyhole } from 'lucide-react';
import { useStore } from './store-context';
import { cartTotal, money, store } from './catalog';
import { CheckoutReviews } from './checkout-reviews';
import { buildOrder, ORDER_KEY, type OrderForm } from './order';

const logo=store.header.match(/<img[^>]+src="([^"]+)"/)?.[1]??'/favicon.png';
const states='AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
function Field({label,optional=false,...input}:{label:string;optional?:boolean}&InputHTMLAttributes<HTMLInputElement>) {
 return <label className="co-field"><input placeholder=" " required={!optional} {...input}/><span>{label}{optional&&' (opcional)'}</span></label>;
}

export function CheckoutPage() {
 const {checkoutItems,updateCheckoutQuantity,ready}=useStore();
 const [method,setMethod]=useState<'card'|'pix'>('pix');
 const [expanded,setExpanded]=useState(false);
 const [error,setError]=useState('');
 const total=cartTotal(checkoutItems);
 function finish(event:FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data=Object.fromEntries([...new FormData(event.currentTarget)].map(([key,value])=>[key,String(value).trim()])) as Record<string,string>;
  const form:OrderForm={...data,nome:[data.nome,data.sobrenome].filter(Boolean).join(' ')};
  try { localStorage.setItem(ORDER_KEY,JSON.stringify(buildOrder(form,checkoutItems,method))); }
  catch { setError('Não foi possível salvar o pedido neste navegador.'); return; }
  window.location.assign('/meu-pedido.html?abrir=1');
 }
 const summary=<>
  <ul className="co-items">{checkoutItems.map((item,index)=><li key={item.product.slug+item.personalization+index}>
   <div className="co-thumb"><img src={item.product.image} alt="" width="64" height="64"/><span>{item.quantity}</span></div>
   <div className="co-item-info"><p>{item.product.title}</p>{item.personalization&&<small>{item.personalization}</small>}
    <div className="co-quantity"><button type="button" aria-label={`Diminuir quantidade do item ${index+1}`} disabled={item.quantity===1} onClick={()=>updateCheckoutQuantity(index,item.quantity-1)}>−</button><output>{item.quantity}</output><button type="button" aria-label={`Aumentar quantidade do item ${index+1}`} onClick={()=>updateCheckoutQuantity(index,item.quantity+1)}>+</button></div>
   </div>
   <strong>{money(item.product.price*item.quantity)}</strong>
  </li>)}</ul>
  <dl className="co-totals"><div><dt>Subtotal</dt><dd>{money(total)}</dd></div><div><dt>Frete</dt><dd className="co-mute">A calcular</dd></div><div className="co-total"><dt>Total</dt><dd><small>BRL</small> {money(total)}</dd></div></dl>
 </>;
 const option=(value:'pix'|'card',label:string,detail:string)=><div className="co-option" data-selected={method===value}>
  <label><input type="radio" name="pagamento" checked={method===value} onChange={()=>setMethod(value)}/>{label}</label>
  {method===value&&<p>{detail}</p>}
 </div>;
 return <div className="co">
  <header className="co-header"><Link to="/" aria-label="CARBOX BRASIL — Início"><img src={logo} alt="CARBOX BRASIL" width="80" height="48"/></Link><LockKeyhole size={20} aria-hidden="true"/></header>
  {!ready?<div className="co-empty">Carregando seu pedido…</div>:!checkoutItems.length?<main className="co-empty"><h1>Nenhum produto selecionado</h1><p>Escolha um produto e clique em Comprar agora.</p><Link to="/collections/all">Ver produtos</Link></main>:
  <main className="co-layout">
   <div className="co-mobile-summary"><button type="button" aria-expanded={expanded} onClick={()=>setExpanded(value=>!value)}><span>{expanded?'Ocultar':'Mostrar'} resumo do pedido {expanded?'⌃':'⌄'}</span><strong>{money(total)}</strong></button>{expanded&&<div>{summary}</div>}</div>
   <div className="co-main">
    <form onSubmit={finish}>
     <h2>Contato</h2>
     <Field name="email" type="email" label="E-mail" autoComplete="email"/>
     <h2>Entrega</h2>
     <label className="co-field co-select"><select name="pais" defaultValue="BR"><option value="BR">Brasil</option></select><span>País/Região</span></label>
     <div className="co-row"><Field name="nome" label="Nome" autoComplete="given-name"/><Field name="sobrenome" label="Sobrenome" autoComplete="family-name"/></div>
     <Field name="cpf" label="CPF" inputMode="numeric" pattern="\d{3}\.?\d{3}\.?\d{3}-?\d{2}" title="Digite os 11 números do CPF" maxLength={14}/>
     <Field name="cep" label="CEP" inputMode="numeric" autoComplete="postal-code" pattern="\d{5}-?\d{3}" title="Digite os 8 números do CEP" maxLength={9}/>
     <Field name="rua" label="Endereço" autoComplete="address-line1"/>
     <div className="co-row"><Field name="numero" label="Número"/><Field name="complemento" label="Complemento" optional autoComplete="address-line2"/></div>
     <Field name="bairro" label="Bairro"/>
     <div className="co-row"><Field name="cidade" label="Cidade" autoComplete="address-level2"/><label className="co-field co-select"><select name="uf" required defaultValue="" autoComplete="address-level1"><option value="" disabled>Selecione</option>{states.map(uf=><option key={uf}>{uf}</option>)}</select><span>Estado</span></label></div>
     <Field name="telefone" type="tel" label="Telefone / WhatsApp" autoComplete="tel"/>
     <h3>Forma de frete</h3>
     <div className="co-note">O valor e o prazo do frete ainda não são calculados nesta página.</div>
     <h2>Pagamento</h2>
     <div className="co-options">
      {option('pix','Pix','O código Pix ainda não é gerado aqui. Nenhum valor é cobrado.')}
      {option('card','Cartão de crédito','O pagamento com cartão ainda não está conectado. Nenhum valor é cobrado.')}
     </div>
     {error&&<p className="store-error" role="alert">{error}</p>}
     <button type="submit" className="co-pay">Finalizar pedido</button>
     <p className="co-mute co-after">Seu pedido fica registrado como aguardando pagamento.</p>
    </form>
    <CheckoutReviews items={checkoutItems}/>
   </div>
   <aside className="co-summary" aria-label="Resumo do pedido"><div>{summary}</div></aside>
  </main>}
 </div>;
}
