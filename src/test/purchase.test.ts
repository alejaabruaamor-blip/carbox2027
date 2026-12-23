import {describe,it,expect} from 'vitest';
import {findProduct} from '@/components/store/catalog';
import {emptyChoice} from '@/components/store/personalization';
import {preparePurchase,purchaseDestination} from '@/components/store/purchase';
const car=findProduct('gelacar');
if(!car)throw Error('Produto original ausente');
const choice={...emptyChoice(),view:'front',category:'pickup',brand:'Mitsubishi',model:'L200 Savana',year:'2015',color:'Preto',plate:'ANA',confirmed:true};
describe('Destino da compra',()=>{
 it('sends Comprar agora to checkout and Adicionar ao carrinho only to cart',()=>{expect(purchaseDestination(true)).toBe('checkout');expect(purchaseDestination(false)).toBe('cart')});
 it('requires complete personalization before either action',()=>{expect(preparePurchase(car,1,[emptyChoice()]).items).toEqual([]);expect(preparePurchase(car,1,[emptyChoice()]).error).not.toBe('');expect(preparePurchase(car,1,[choice]).error).toBe('')});
 it('carries every selected unit and its personalization into checkout',()=>{const result=preparePurchase(car,2,[choice,{...choice,plate:'BIA',view:'rear'}]);expect(result.items).toHaveLength(2);expect(result.items[0]?.personalization).toBe('Mitsubishi L200 Savana 2015 • Preto • Frente • Placa: ANA');expect(result.items[1]?.personalization).toBe('Mitsubishi L200 Savana 2015 • Preto • Traseira • Placa: BIA');expect(result.items.map(item=>item.quantity)).toEqual([1,1])});
 it('blocks checkout if an additional unit has not been configured',()=>{expect(preparePurchase(car,2,[choice]).error).toContain('unidade 2');expect(preparePurchase(car,2,[choice]).items).toHaveLength(0)});
});