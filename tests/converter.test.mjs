import test from 'node:test';
import assert from 'node:assert/strict';
import { convert, units } from '../src/converter.mjs';
const cases = [
 ['Length',1,'Kilometer','Meter',1000], ['Length',1,'Meter','Centimeter',100], ['Length',1,'Mile','Meter',1609.344],
 ['Weight',1,'Kilogram','Gram',1000], ['Weight',1,'Pound','Ounce',16],
 ['Temperature',100,'Celsius','Fahrenheit',212], ['Temperature',32,'Fahrenheit','Celsius',0], ['Temperature',0,'Celsius','Kelvin',273.15], ['Temperature',273.15,'Kelvin','Celsius',0], ['Temperature',-40,'Fahrenheit','Celsius',-40], ['Temperature',0,'Kelvin','Celsius',-273.15],
 ['Volume',1,'Liter','Milliliter',1000], ['Volume',1,'US gallon','US cup',16],
 ['Speed',36,'km/h','m/s',10], ['Speed',1,'mph','m/s',0.44704],
 ['Time',1,'Hour','Minute',60], ['Time',1,'Day','Second',86400], ['Length',0,'Meter','Foot',0], ['Length',2.5,'Meter','Centimeter',250]
];
for (const [category,value,from,to,expected] of cases) test(`${value} ${from} to ${to}`,()=>assert.ok(Math.abs(convert(value,category,from,to)-expected)<1e-9));
test('All six categories and identity conversions',()=>{assert.equal(Object.keys(units).length,6);for(const [category,group] of Object.entries(units))for(const unit of Object.keys(group))assert.ok(Math.abs(convert(10,category,unit,unit)-10)<1e-9);});
test('Reject unknown category',()=>assert.throws(()=>convert(1,'Unknown','Meter','Foot'),/Invalid unit/));
test('Reject unknown source unit',()=>assert.throws(()=>convert(1,'Length','Gram','Foot'),/Invalid unit/));
test('Reject unknown target unit',()=>assert.throws(()=>convert(1,'Length','Meter','Gram'),/Invalid unit/));
test('Reject nonnumeric input',()=>assert.throws(()=>convert('1','Length','Meter','Foot'),/valid number/));
test('Reject NaN and infinity',()=>{for(const value of [NaN,Infinity,-Infinity])assert.throws(()=>convert(value,'Length','Meter','Foot'),/valid number/);});
test('Reject below absolute zero',()=>assert.throws(()=>convert(-1,'Temperature','Kelvin','Celsius'),/absolute zero/));
test('Reject overflow',()=>assert.throws(()=>convert(Number.MAX_VALUE,'Length','Kilometer','Meter'),/out of range/));
