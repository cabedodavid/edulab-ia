(function(root,factory){const v=factory();if(typeof module==='object'&&module.exports)module.exports=v;else root.DebugEngine=v;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const clone=x=>JSON.parse(JSON.stringify(x));
const compare=(x,cmp,n)=>({ge:x>=n,gt:x>n,lt:x<n,le:x<=n,eq:x===n,ne:x!==n})[cmp];
function execute(program,input){
 let value=input;const trace=[];
 function run(nodes,prefix=[]){
  nodes.forEach((node,i)=>{
   const path=prefix.concat(i),before=value;
   if(node.type==='op'){
    if(node.op==='add')value+=node.n;else if(node.op==='sub')value-=node.n;else if(node.op==='mul')value*=node.n;else throw Error('Invalid op');
    trace.push({type:'op',path,op:node.op,n:node.n,before,after:value});
   }else if(node.type==='repeat'){
    if(!Number.isInteger(node.n)||node.n<1||node.n>5)throw Error('Invalid repeat');
    for(let k=1;k<=node.n;k++){trace.push({type:'repeat',path,iteration:k,n:node.n,before:value,after:value});run(node.body,path.concat('body'));}
   }else if(node.type==='if'){
    const result=compare(value,node.cmp,node.n);trace.push({type:'if',path,cmp:node.cmp,n:node.n,result,before:value,after:value});
    run(result?node.yes:node.no,path.concat(result?'yes':'no'));
   }else throw Error('Invalid block');
   if(trace.length>500||!Number.isSafeInteger(value))throw Error('Program limit');
  });
 }
 run(program);
 return {output:value,trace};
}
function test(program,cases){return cases.map(c=>{const r=execute(program,c.input);return {...c,...r,pass:r.output===c.expected};});}
function valueAt(obj,path){return path.reduce((v,k)=>v[k],obj);}
function setAt(obj,path,value){const copy=clone(obj);valueAt(copy,path.slice(0,-1))[path[path.length-1]]=value;return copy;}
return {clone,execute,test,valueAt,setAt,compare};
});
