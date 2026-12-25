(function(root,factory){const v=factory();if(typeof module==='object'&&module.exports)module.exports=v;else root.NumericEngine=v;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const total=c=>c.lines.reduce((a,[p,n])=>a+p.price*n,0);
function start(type,c){return {answer:'',quantity:0,tens:0,units:0,order:[],groups:type==='share'?Array(c.groups).fill(0):[],coins:{},qty:type==='cart'?Array(c.products.length).fill(0):[],hour:'',minute:'',parts:[]};}
const coinValue=s=>Object.entries(s.coins).reduce((a,[v,n])=>a+Number(v)*n,0);
const cartStats=(c,s)=>({cost:c.products.reduce((a,p,i)=>a+p.price*(s.qty[i]||0),0),quantity:s.qty.reduce((a,n)=>a+n,0),distinct:s.qty.filter(n=>n>0).length,required:s.qty[c.required]>0});
function expected(type,c){switch(type){
 case 'count':case 'build':case 'base':return c.n;
 case 'compare':return c.a===c.b?'=':c.a>c.b?'>':'<';
 case 'order':return c.numbers.slice().sort((a,b)=>a-b);
 case 'add':return c.a+c.b;case 'sub':return c.a-c.b;case 'multiply':return c.a*c.b;case 'share':return c.n/c.groups;case 'mixed':return c.a+c.b-c.c;
 case 'coins':return c.cents;case 'total':return total(c);case 'change':return c.paid-c.price;case 'cash':return c.paid-total(c);
 case 'clock':return [c.hour,c.minute];case 'duration':return c.end-c.start;case 'measure':return c.end-c.start;case 'fraction':return c.n;case 'scale':return c.materials/c.lots*c.targetLots;case 'cart':return c.n;
 default:throw Error('type '+type);
 }}
function whole(x){return /^\d+$/.test(String(x).trim())?Number(String(x).trim()):null;}
function money(x){const s=String(x).trim().replace(',','.');if(!/^\d+(?:\.\d{0,2})?$/.test(s))return null;const [a,b='']=s.split('.');return Number(a)*100+Number(b.padEnd(2,'0'));}
function check(type,c,s){const e=expected(type,c);switch(type){
 case 'build':return s.quantity===e;
 case 'compare':return s.answer===e;
 case 'base':return s.tens*10+s.units===e&&s.units>=0&&s.units<=9;
 case 'order':return s.order.length===e.length&&s.order.every((v,i)=>v===e[i]);
 case 'share':return s.groups.length===c.groups&&s.groups.every(n=>n===e);
 case 'coins':case 'change':return coinValue(s)===e;
 case 'total':case 'cash':return money(s.answer)===e;
 case 'cart':{const v=cartStats(c,s);return v.quantity===c.n&&v.distinct>=c.distinct&&v.required&&v.cost<=c.budget;}
 case 'clock':return s.hour!==''&&s.minute!==''&&Number(s.hour)===e[0]&&Number(s.minute)===e[1];
 case 'fraction':return new Set(s.parts).size===e&&s.parts.every(n=>n>=0&&n<c.d);
 default:return whole(s.answer)===e;
 }}
function carts(c){const out=[];function go(q){if(q.length===c.products.length){if(check('cart',c,{qty:q}))out.push(q);return;}for(let i=0;i<=c.n;i++)go([...q,i]);}go([]);return out;}
return {start,expected,check,coinValue,cartStats,carts,total,money,whole};
});
