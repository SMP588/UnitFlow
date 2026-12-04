import {units,convert} from './converter.mjs';
const $=id=>document.getElementById(id);const category=$('category'),from=$('from'),to=$('to'),amount=$('amount');
let history=[];try{history=JSON.parse(localStorage.getItem('unitflow-history')||'[]');if(!Array.isArray(history))history=[];}catch{}
function options(el,items){el.replaceChildren(...items.map(x=>new Option(x,x)));}
function calculate(){try{if(amount.value.trim()==='')throw Error('Enter a number');const n=convert(Number(amount.value),category.value,from.value,to.value);$('result').textContent=Number(n.toPrecision(12)).toString();$('error').textContent='';$('save').disabled=false;}catch(e){$('result').textContent='—';$('error').textContent=e.message;$('save').disabled=true;}}
function reset(){const list=Object.keys(units[category.value]);options(from,list);options(to,list);to.selectedIndex=1;calculate();}
function render(){ $('history').replaceChildren(...(history.length?history:['No saved conversions yet.']).map(x=>{const li=document.createElement('li');li.textContent=x;return li;}));}
function persist(){try{localStorage.setItem('unitflow-history',JSON.stringify(history));}catch{}render();}
options(category,Object.keys(units));category.addEventListener('change',reset);[amount,from,to].forEach(el=>el.addEventListener('input',calculate));$('swap').onclick=()=>{[from.value,to.value]=[to.value,from.value];calculate();};$('save').onclick=()=>{history.unshift(`${amount.value} ${from.value} = ${$('result').textContent} ${to.value}`);history=history.slice(0,20);persist();};$('clear').onclick=()=>{history=[];persist();};reset();render();
