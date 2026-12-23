import type { CartItem, Product } from './catalog';
import { personalizationComplete, personalizationLabel, type VehicleChoice } from './personalization';
export function preparePurchase(product:Product, quantity:number, choices:VehicleChoice[]):{items:CartItem[];error:string} {
 const personalized=product.slug==='gelacar'||product.slug==='gelatruck';
 if(personalized){const incomplete=Array.from({length:quantity},(_,index)=>choices[index]).findIndex(choice=>!choice||!personalizationComplete(choice,product.slug==='gelatruck'));if(incomplete!==-1)return {items:[],error:`Complete a personalização${quantity>1?` da unidade ${incomplete+1}`:''} e confirme o nome da placa para continuar.`};}
 return {error:'',items:personalized?choices.slice(0,quantity).map(choice=>({product,quantity:1,personalization:personalizationLabel(choice,product.slug==='gelatruck')})):[{product,quantity,personalization:''}]};
}
export function purchaseDestination(buyNow:boolean) {return buyNow?'checkout':'cart';}