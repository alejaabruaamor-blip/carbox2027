import { describe, expect, it } from 'vitest';
import { emptyChoice, personalizationComplete, personalizationLabel, type VehicleChoice } from '@/components/store/personalization';
const car:VehicleChoice={...emptyChoice(),view:'rear',category:'hatch',brand:'Volkswagen',model:'Gol',year:'2020',color:'Preto',plate:'JOÃO',confirmed:true};
describe('Personalização completa',()=>{
 it('requires side, category, brand, model, year, color and confirmed plate for GelaCar',()=>{expect(personalizationComplete(car,false)).toBe(true);for(const field of ['view','category','brand','model','year','color','plate'] as const)expect(personalizationComplete({...car,[field]:''},false)).toBe(false);expect(personalizationComplete({...car,confirmed:false},false)).toBe(false)});
 it('keeps the chosen side and all vehicle details in the cart label',()=>{expect(personalizationLabel(car,false)).toBe('Volkswagen Gol 2020 • Preto • Traseira • Placa: JOÃO')});
 it('requires the truck and confirmed plate, without car-only choices',()=>{const truck={...emptyChoice(),brand:'Scania',model:'R',color:'Azul',plate:'MARIA',confirmed:true};expect(personalizationComplete(truck,true)).toBe(true);expect(personalizationComplete({...truck,confirmed:false},true)).toBe(false);expect(personalizationLabel(truck,true)).toBe('Scania R • Azul • Placa: MARIA')});
 it('does not accept a future or malformed car year',()=>{expect(personalizationComplete({...car,year:'9999'},false)).toBe(false);expect(personalizationComplete({...car,year:'20'},false)).toBe(false)});
});