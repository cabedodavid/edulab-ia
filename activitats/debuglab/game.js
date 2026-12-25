(() => {
'use strict';
const L=window.DebugLevels,E=window.DebugEngine,$=id=>document.getElementById(id);
const words={
langLabel:['Idioma','Idioma','Language'],subtitle:['Taller de reparació de programes','Taller de reparación de programas','Program repair workshop'],
journeyTitle:['El teu progrés','Tu progreso','Your progress'],stages:[['Seqüències','Secuencias','Sequences'],['Bucles','Bucles','Loops'],['Condicionals','Condicionales','Conditions'],['Programes mixtos','Programas mixtos','Mixed programs']],
mission:['REPTE','RETO','CHALLENGE'],completedBadge:['✓ Superat','✓ Superado','✓ Solved'],hint:['💡 Pista','💡 Pista','💡 Hint'],hideHint:['Amaga la pista','Oculta la pista','Hide hint'],
programTitle:['Programa','Programa','Program'],programHelp:['Canvia els blocs que cregues incorrectes.','Cambia los bloques que creas incorrectos.','Edit the blocks you think are wrong.'],
codeCap:['INICI','INICIO','START'],endCap:['FI','FIN','END'],run:['▶ Executa totes les proves','▶ Ejecuta todas las pruebas','▶ Run all tests'],reset:['↺ Reinicia el codi','↺ Reinicia el código','↺ Reset code'],
testsTitle:['Banc de proves','Banco de pruebas','Test bench'],testsHelp:['Tots els casos han de donar el resultat esperat.','Todos los casos deben dar el resultado esperado.','All cases must match the expected output.'],
traceTitle:['Depurador pas a pas','Depurador paso a paso','Step-by-step debugger'],traceHelp:['Selecciona un cas de prova.','Selecciona un caso de prueba.','Select a test case.'],
loadLabel:['Càrrega actual','Carga actual','Current load'],unit:['paquets','paquetes','parcels'],step:['Pas següent →','Paso siguiente →','Next step →'],
stepBack:['Pas anterior','Paso anterior','Previous step'],traceReset:['Reinicia la traça','Reinicia la traza','Reset trace'],
next:['Repte següent →','Reto siguiente →','Next challenge →'],guideTitle:['Com es juga?','¿Cómo se juega?','How to play?'],
guideNote:['Els símbols ≥ i ≤ inclouen el nombre límit; > i < no. = significa igual i ≠, diferent. Pots superar un repte amb qualsevol correcció que passe totes les proves.','Los símbolos ≥ y ≤ incluyen el número límite; > y < no. = significa igual y ≠, distinto. Puedes superar un reto con cualquier corrección que pase todas las pruebas.','The ≥ and ≤ symbols include the boundary number; > and < do not. = means equal and ≠ means not equal. Any solution that passes all test cases is accepted.'],
guideSteps:[['Llig l’objectiu: què ha de fer el programa amb els paquets?','Lee el objetivo: ¿qué debe hacer el programa con los paquetes?','Read the objective: what should the program do with the parcels?'],['Executa totes les proves per comparar el resultat real i l’esperat.','Ejecuta todas las pruebas para comparar el resultado real y el esperado.','Run all tests to compare actual and expected results.'],['Selecciona un cas i avança bloc a bloc. Observa on apareix la diferència.','Selecciona un caso y avanza bloque a bloque. Observa dónde aparece la diferencia.','Select a case and step through the blocks. Find where the difference appears.'],['Modifica els valors, operacions o condicions dels blocs i torna a executar.','Modifica los valores, operaciones o condiciones de los bloques y vuelve a ejecutar.','Edit the block values, operations or conditions and run again.']],
add:['Suma','Suma','Add'],sub:['Resta','Resta','Subtract'],mul:['Multiplica','Multiplica','Multiply'],repeat:['Repeteix','Repite','Repeat'],times:['vegades','veces','times'],condition:['Si càrrega','Si carga','If load'],yes:['Aleshores','Entonces','Then'],no:['Si no','Si no','Else'],
operation:['Operació','Operación','Operation'],amount:['Quantitat','Cantidad','Amount'],repetitions:['Repeticions','Repeticiones','Repetitions'],comparison:['Comparació','Comparación','Comparison'],threshold:['Nombre límit','Número límite','Boundary'],
input:['Entrada','Entrada','Input'],expected:['Esperat','Esperado','Expected'],actual:['Obtingut','Obtenido','Actual'],case:['Cas','Caso','Case'],pending:['Pendent','Pendiente','Pending'],
ready:['Executa les proves o avança pas a pas per detectar l’error.','Ejecuta las pruebas o avanza paso a paso para detectar el error.','Run tests or step through the program to detect the bug.'],
edited:['Canvis aplicats. Torna a provar el programa.','Cambios aplicados. Vuelve a probar el programa.','Changes applied. Test the program again.'],
traceReady:['El tren comença amb la càrrega d’entrada. Avança un pas.','El tren empieza con la carga de entrada. Avanza un paso.','The train starts with the input load. Take one step.'],
true:['Vertader','Verdadero','True'],false:['Fals','Falso','False'],success:['Totes les proves superades! El programa ja funciona.','¡Todas las pruebas superadas! El programa ya funciona.','All tests passed! The program works.'],
finalSuccess:['Has completat l’últim repte!','¡Has completado el último reto!','You completed the final challenge!'],
allSuccess:['Has superat els 20 reptes! Excel·lent treball de depuració.','¡Has superado los 20 retos! Excelente trabajo de depuración.','You completed all 20 challenges! Excellent debugging.'],
fail:['Encara hi ha casos que no coincideixen. Revisa la traça i modifica el codi.','Aún hay casos que no coinciden. Revisa la traza y modifica el código.','Some cases do not match yet. Inspect the trace and edit the code.'],
casePass:['Aquest cas és correcte. Prova la resta.','Este caso es correcto. Prueba los demás.','This case is correct. Test the others.'],
caseFail:['Aquest cas no coincideix. Revisa on es produeix la diferència.','Este caso no coincide. Revisa dónde se produce la diferencia.','This case does not match. Find where the difference occurs.'],
passed:['correctes','correctos','passed'],changes:['canvis','cambios','edits'],end:['Resultat final','Resultado final','Final output'],
guideLevel:['Nivells','Niveles','Levels'],progressLabel:['Progrés de reptes','Progreso de retos','Challenge progress'],
testOutcome:['Resultat de la prova','Resultado de la prueba','Test result']
};
const symbols={add:'+',sub:'−',mul:'×',ge:'≥',gt:'>',lt:'<',le:'≤',eq:'=',ne:'≠'};
const key='edulab.debuglab.v1';
let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
let lang=[0,1,2].includes(saved.lang)?saved.lang:0,level=Number.isInteger(saved.level)&&saved.level>=0&&saved.level<L.length?saved.level:0;
const solved=new Set(Array.isArray(saved.solved)?saved.solved.filter(n=>Number.isInteger(n)&&n>=0&&n<L.length):[]);
let drafts={},program,results,activeCase=0,pos=0,showHint=false,feedback='ready';
const t=k=>words[k]?.[lang]??k;
const loc=x=>x[lang];
const row=()=>L[level];
const letter=i=>String.fromCharCode(65+i);
function persist(){try{localStorage.setItem(key,JSON.stringify({lang,level,solved:[...solved]}));}catch{}}
function selectLevel(i){if(i<0||i>=L.length)return;if(program)drafts[level]=E.clone(program);level=i;program=E.clone(drafts[i]||L[i].initial);activeCase=0;pos=0;results=Array(row().cases.length).fill(null);showHint=false;feedback='ready';persist();render();}
function el(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;}
function countChange(a,b){if(typeof a!=='object'||a===null)return a===b?0:1;return Object.keys(a).reduce((sum,k)=>sum+countChange(a[k],b[k]),0);}
function selector(path,field,options,cls=''){
 const val=E.valueAt(program,path),orig=E.valueAt(row().initial,path);
 const s=el('select',cls+(val!==orig?' edited':''));s.dataset.path=JSON.stringify(path);s.setAttribute('aria-label',t(field));
 for(const [v,label] of options){const o=el('option','',label);o.value=v;s.append(o);}s.value=String(val);
 s.addEventListener('change',()=>{const v=typeof val==='number'?Number(s.value):s.value;program=E.setAt(program,path,v);s.classList.toggle('edited',v!==orig);drafts[level]=E.clone(program);results.fill(null);pos=0;feedback='edited';refresh();});
 return s;
}
const nums=(a,b)=>Array.from({length:b-a+1},(_,i)=>[a+i,String(a+i)]);
function codeBlock(node,path){
 const wrap=el('div','block '+({op:'operation',repeat:'repeat',if:'condition'}[node.type]));wrap.dataset.block=JSON.stringify(path);
 const h=el('div','block-header');wrap.append(h);
 if(node.type==='op'){
  h.append(el('span','block-icon',symbols[node.op]),selector(path.concat('op'),'operation',['add','sub','mul'].map(k=>[k,t(k)])),selector(path.concat('n'),'amount',nums(0,10),'number'));
  const opselect=h.querySelector('select');opselect.addEventListener('change',()=>h.querySelector('.block-icon').textContent=symbols[opselect.value]);
 }else if(node.type==='repeat'){
  h.append(el('span','block-icon','↻'),el('b','',t('repeat')),selector(path.concat('n'),'repetitions',nums(1,5),'number'),el('b','',t('times')));
  wrap.append(branch(node.body,path.concat('body')));
 }else{
  h.append(el('span','block-icon','?'),el('b','',t('condition')),selector(path.concat('cmp'),'comparison',['ge','gt','lt','le','eq','ne'].map(k=>[k,symbols[k]])),selector(path.concat('n'),'threshold',nums(0,12),'number'));
  wrap.append(branch(node.yes,path.concat('yes'),t('yes')),branch(node.no,path.concat('no'),t('no')));
 }
 return wrap;
}
function branch(nodes,prefix,name){const b=el('div','branch');if(name)b.append(el('span','branch-name',name));nodes.forEach((v,i)=>b.append(codeBlock(v,prefix.concat(i))));return b;}
function renderProgram(){$('program').replaceChildren(...program.map((n,i)=>codeBlock(n,[i])));}
function renderLevels(){
 $('levels').replaceChildren();for(let group=0;group<4;group++){const g=el('div','level-group');g.setAttribute('aria-label',loc(words.stages[group]));for(let i=group*5;i<group*5+5;i++){const b=el('button','level'+(solved.has(i)?' done':'')+(i===level?' current':''),String(i+1));b.type='button';b.setAttribute('aria-label',t('mission')+' '+(i+1)+': '+loc(L[i].title)+(solved.has(i)?' ✓':''));if(i===level)b.setAttribute('aria-current','step');if(solved.has(i))b.append(el('span','mark','✓'));b.onclick=()=>selectLevel(i);g.append(b);}$('levels').append(g);}
 $('progressText').textContent=solved.size+' / '+L.length;$('progressBar').style.width=(solved.size/L.length*100)+'%';$('progress').setAttribute('aria-valuenow',solved.size);$('progress').setAttribute('aria-label',t('progressLabel'));
 $('stage').textContent=loc(words.stages[Math.floor(level/5)]);$('completedBadge').hidden=!solved.has(level);
}
function resultState(){return results.filter(r=>r?.pass).length;}
function renderTests(){
 $('testCards').replaceChildren();
 row().cases.forEach((c,i)=>{
  const r=results[i],b=el('button','test-card'+(i===activeCase?' selected':'')+(r?(r.pass?' pass':' fail'):''));b.type='button';b.setAttribute('aria-pressed',String(i===activeCase));
  const tag=el('div','test-id',t('case'));tag.append(el('strong','',letter(i)+(r?(r.pass?' ✓':' ×'):'')));b.append(tag);
  for(const [label,v,cls] of [[t('input'),c.input,''],[t('expected'),c.expected,''],[t('actual'),r?r.output:'—','actual']]){const m=el('div','metric '+cls);m.append(el('small','',label),el('strong','',String(v)));b.append(m);}
  b.setAttribute('aria-label',t('case')+' '+letter(i)+', '+t('input')+' '+c.input+', '+t('expected')+' '+c.expected+', '+t('actual')+' '+(r?r.output:t('pending'))+(r?(r.pass?' ✓':' ×'):''));
  b.onclick=()=>{activeCase=i;pos=0;renderTests();renderTrace();};$('testCards').append(b);
 });
 $('testCount').textContent=resultState()+' / '+row().cases.length+' '+t('passed');
}
function traceText(e){
 if(!e)return t('traceReady');
 if(e.type==='op')return e.before+' '+symbols[e.op]+' '+e.n+' = '+e.after;
 if(e.type==='if')return e.before+' '+symbols[e.cmp]+' '+e.n+' → '+t(e.result?'true':'false')+' · '+t(e.result?'yes':'no');
 return t('repeat')+' '+e.iteration+' / '+e.n;
}
function renderTrace(){
 const c=row().cases[activeCase],calc=E.execute(program,c.input),trace=calc.trace;
 pos=Math.max(0,Math.min(pos,trace.length));const step=pos?trace[pos-1]:null,value=step?step.after:c.input;
 $('stepTag').textContent=letter(activeCase)+' · '+pos+'/'+trace.length;$('loadValue').textContent=value;$('parcels').replaceChildren();
 const visible=Math.min(Math.max(0,value),12);for(let i=0;i<visible;i++)$('parcels').append(el('span','','📦'));if(value>12)$('parcels').append(el('span','overflow','+'+(value-12)));if(value<0)$('parcels').append(el('span','overflow','−'));
 $('traceEvent').textContent=traceText(step)+(pos===trace.length?' · '+t('end')+': '+calc.output+(calc.output===c.expected?' ✓':' ×'):'');
 $('stepBack').disabled=pos===0;$('step').disabled=pos>=trace.length;$('traceReset').disabled=pos===0;
 document.querySelectorAll('[data-block]').forEach(n=>n.classList.toggle('active',!!step&&n.dataset.block===JSON.stringify(step.path)));
}
function renderFeedback(){
 const ok=results.every(r=>r?.pass);$('feedback').className='feedback'+((feedback==='success'||feedback==='finalSuccess'||feedback==='allSuccess'||feedback==='casePass')?' success':(feedback==='fail'||feedback==='caseFail')?' error':'');
 $('feedback').textContent=t(feedback)+((feedback==='finalSuccess'&&solved.size===L.length)?' '+t('allSuccess'):'');$('next').hidden=!ok||level===L.length-1;
}
function refresh(){ $('changed').textContent=countChange(program,row().initial)+' '+t('changes');renderTests();renderTrace();renderFeedback();}
function updateHint(){$('hintText').hidden=!showHint;$('hintText').textContent=loc(row().hint);$('hint').textContent=showHint?t('hideHint'):t('hint');$('hint').setAttribute('aria-expanded',String(showHint));}
function render(){
 document.documentElement.lang=['ca','es','en'][lang];$('lang').value=lang;
 for(const id of ['langLabel','subtitle','journeyTitle','completedBadge','programTitle','programHelp','codeCap','endCap','run','reset','testsTitle','testsHelp','traceTitle','traceHelp','loadLabel','unit','step','next','guideTitle','guideNote'])$(id).textContent=t(id);
 for(const id of ['stepBack','traceReset']){$(id).setAttribute('aria-label',t(id));$(id).title=t(id);}
 $('journey').setAttribute('aria-label',t('guideLevel'));$('guideSteps').replaceChildren(...words.guideSteps.map(s=>el('li','',loc(s))));
 $('missionTag').textContent=t('mission')+' '+String(level+1).padStart(2,'0');$('title').textContent=loc(row().title);$('goal').textContent=loc(row().goal);renderLevels();renderProgram();updateHint();refresh();
}
function markIfDone(){if(results.every(r=>r?.pass)){solved.add(level);persist();feedback=solved.size===L.length?'allSuccess':level===L.length-1?'finalSuccess':'success';renderLevels();return true;}return false;}
$('lang').addEventListener('change',()=>{lang=Number($('lang').value);persist();render();});
$('hint').onclick=()=>{showHint=!showHint;updateHint();};
$('run').onclick=()=>{results=E.test(program,row().cases);pos=0;feedback='fail';markIfDone();refresh();};
$('reset').onclick=()=>{program=E.clone(row().initial);drafts[level]=E.clone(program);results.fill(null);pos=0;feedback='ready';showHint=false;renderProgram();updateHint();refresh();};
$('step').onclick=()=>{const c=row().cases[activeCase],r=E.execute(program,c.input);if(pos>=r.trace.length)return;pos++;if(pos===r.trace.length){results[activeCase]={...c,...r,pass:r.output===c.expected};feedback=results[activeCase].pass?'casePass':'caseFail';markIfDone();renderTests();renderFeedback();}renderTrace();};
$('stepBack').onclick=()=>{pos=Math.max(0,pos-1);renderTrace();};$('traceReset').onclick=()=>{pos=0;renderTrace();};
$('next').onclick=()=>{if(results.every(r=>r?.pass))selectLevel(level+1);};
selectLevel(level);
})();
