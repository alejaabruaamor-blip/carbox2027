export type VehicleChoice = { view: string; category: string; brand: string; model: string; year: string; color: string; plate: string; confirmed: boolean; manual: boolean; collapsed: boolean };
export const emptyChoice = (): VehicleChoice => ({view:'',category:'',brand:'',model:'',year:'',color:'',plate:'',confirmed:false,manual:false,collapsed:false});
export function vehicleReady(choice: VehicleChoice, truck: boolean) {
 return !!(choice.brand.trim() && choice.model.trim() && choice.color && (truck || (choice.view && choice.category && /^\d{4}$/.test(choice.year) && Number(choice.year)>=1990 && Number(choice.year)<=new Date().getFullYear())));
}
export function personalizationComplete(choice: VehicleChoice, truck: boolean) { return vehicleReady(choice,truck) && !!choice.plate.trim() && choice.confirmed; }
export function personalizationLabel(choice: VehicleChoice, truck: boolean) { return `${choice.brand.trim()} ${choice.model.trim()}${truck?'':` ${choice.year}`} • ${choice.color}${truck?'':` • ${choice.view==='front'?'Frente':'Traseira'}`} • Placa: ${choice.plate.trim().toUpperCase()}`; }