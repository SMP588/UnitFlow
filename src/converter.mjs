export const units={Length:{Meter:1,Kilometer:1000,Centimeter:.01,Mile:1609.344,Foot:.3048,Inch:.0254},Weight:{Kilogram:1,Gram:.001,Pound:.45359237,Ounce:.028349523125},Temperature:{Celsius:1,Fahrenheit:1,Kelvin:1},Volume:{Liter:1,Milliliter:.001,'US gallon':3.785411784,'US cup':.2365882365},Speed:{'m/s':1,'km/h':1/3.6,mph:.44704},Time:{Second:1,Minute:60,Hour:3600,Day:86400}};
export function convert(value,category,from,to){
 const group=units[category];
 if(!group||!Object.hasOwn(group,from)||!Object.hasOwn(group,to))throw Error('Invalid unit');
 if(typeof value!=='number'||!Number.isFinite(value))throw Error('Enter a valid number');
 let result;
 if(category==='Temperature'){
 const c=from==='Fahrenheit'?(value-32)*5/9:from==='Kelvin'?value-273.15:value;
 if(c< -273.15-1e-10)throw Error('Temperature below absolute zero');
 result=to==='Fahrenheit'?c*9/5+32:to==='Kelvin'?c+273.15:c;
 }else result=value*group[from]/group[to];
 if(!Number.isFinite(result))throw Error('Result out of range');
 return result;
}
