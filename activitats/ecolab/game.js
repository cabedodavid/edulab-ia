(()=>{
'use strict';
const {levels:L,bins:B}=window.EcoLevels,E=window.EcoEngine,$=id=>document.getElementById(id);
const words={
langLabel:['Idioma','Idioma','Language'],subtitle:['La Panderola cap a un futur sostenible','La Panderola hacia un futuro sostenible','La Panderola towards a sustainable future'],
journeyTitle:['El teu progrés','Tu progreso','Your progress'],stages:[['Residus','Residuos','Waste'],['Hàbits responsables','Hábitos responsables','Responsible habits'],['Mobilitat sostenible','Movilidad sostenible','Sustainable mobility'],['Ciutat sostenible','Ciudad sostenible','Sustainable city']],
mission:['MISSIÓ','MISIÓN','MISSION'],completedBadge:['✓ Superada','✓ Superada','✓ Completed'],hint:['💡 Pista','💡 Pista','💡 Hint'],hideHint:['Amaga la pista','Oculta la pista','Hide hint'],
wagonTitle:['🚂 Vagó de residus','🚂 Vagón de residuos','🚂 Waste carriage'],wagonHelp:['Toca un residu per seleccionar-lo.','Toca un residuo para seleccionarlo.','Tap an item to select it.'],
binTitle:['Estació de reciclatge','Estación de reciclaje','Recycling station'],binHelp:['Ara toca el contenidor adequat.','Ahora toca el contenedor adecuado.','Now tap the matching bin.'],
sortNote:['Model simplificat: segueix les normes de recollida del teu municipi. Els residus especials tenen punts específics.','Modelo simplificado: sigue las normas de recogida de tu municipio. Los residuos especiales tienen puntos específicos.','Simplified model: follow your local collection rules. Special waste has specific collection points.'],
scoreTitle:['El teu pla','Tu plan','Your plan'],scoreNote:['Tria una millora en cada àmbit. Fitxes i punts simulats; no són mesures reals.','Elige una mejora en cada ámbito. Fichas y puntos simulados; no son medidas reales.','Choose an improvement in every area. Credits and points are simulated, not real measurements.'],
planNote:['🪙 Fitxes gastades · 🌱 Punts ambientals · 🤝 Punts de comunitat i accessibilitat. Els valors són didàctics i només serveixen per a comparar opcions dins del joc.','🪙 Fichas gastadas · 🌱 Puntos ambientales · 🤝 Puntos de comunidad y accesibilidad. Los valores son didácticos y solo sirven para comparar opciones dentro del juego.','🪙 Credits spent · 🌱 Environmental points · 🤝 Community and accessibility points. Values are educational and only compare options within the game.'],
budget:['🪙 Pressupost','🪙 Presupuesto','🪙 Budget'],environment:['🌱 Medi ambient','🌱 Medio ambiente','🌱 Environment'],community:['🤝 Comunitat','🤝 Comunidad','🤝 Community'],
cost:['Fitxes','Fichas','Credits'],eco:['Ambientals','Ambientales','Environmental'],social:['Comunitat','Comunidad','Community'],max:['màx.','máx.','max.'],min:['mín.','mín.','min.'],
reset:['↺ Reinicia la missió','↺ Reinicia la misión','↺ Restart mission'],check:['Comprova el pla','Comprueba el plan','Check the plan'],next:['Missió següent →','Misión siguiente →','Next mission →'],
guideTitle:['Com es juga?','¿Cómo se juega?','How to play?'],
guideSteps:[['Missions 1–5: selecciona un residu i toca el contenidor corresponent. No hi ha penalització per equivocar-se.','Misiones 1–5: selecciona un residuo y toca el contenedor correspondiente. No hay penalización por equivocarse.','Missions 1–5: select an item and tap the matching bin. There is no penalty for mistakes.'],
['Missions 6–20: tria una opció en cada àmbit i observa com canvien els tres indicadors. Pots modificar les decisions tantes vegades com vulgues.','Misiones 6–20: elige una opción en cada ámbito y observa cómo cambian los tres indicadores. Puedes cambiar las decisiones tantas veces como quieras.','Missions 6–20: choose one option in each area and watch the three indicators change. You can revise decisions as often as you like.'],
['Comprova el pla: ha d’ajustar-se al pressupost, aportar una millora en cada àmbit i assolir els objectius ambientals i socials.','Comprueba el plan: debe ajustarse al presupuesto, aportar una mejora en cada ámbito y alcanzar los objetivos ambientales y sociales.','Check the plan: it must stay within the budget, improve every area and reach environmental and social goals.']],
guideNote:['El joc representa situacions simulades. Hi ha moltes maneres de prendre decisions responsables, segons les necessitats i el context de cada persona.','El juego representa situaciones simuladas. Hay muchas maneras de tomar decisiones responsables, según las necesidades y el contexto de cada persona.','The game uses simulated situations. Responsible decisions depend on each person’s needs and context.'],
selected:['Seleccionat','Seleccionado','Selected'],allSorted:['Tots els residus ben classificats!','¡Todos los residuos bien clasificados!','All waste sorted correctly!'],
sortReady:['Selecciona un residu i tria el contenidor.','Selecciona un residuo y elige el contenedor.','Select an item and choose a bin.'],
sortGood:['Molt bé! Residu classificat correctament.','¡Muy bien! Residuo clasificado correctamente.','Well done! Item sorted correctly.'],
sortWrong:['Encara no. Prova un altre contenidor.','Todavía no. Prueba otro contenedor.','Not quite. Try another bin.'],
planReady:['Tria una opció en cada àmbit i comprova el teu pla.','Elige una opción en cada ámbito y comprueba tu plan.','Choose one option in each area and check your plan.'],
planChanged:['Has actualitzat el pla. Revisa els indicadors i comprova’l.','Has actualizado el plan. Revisa los indicadores y compruébalo.','Plan updated. Review the indicators and check it.'],
missing:['Falta triar alguna opció.','Falta elegir alguna opción.','Some areas still need a choice.'],
over:['Has superat el pressupost.','Has superado el presupuesto.','You are over budget.'],
lowEco:['Necessites més punts ambientals.','Necesitas más puntos ambientales.','You need more environmental points.'],
lowSocial:['Necessites més punts de comunitat.','Necesitas más puntos de comunidad.','You need more community points.'],
noImprove:['Cada àmbit ha d’aportar una millora.','Cada ámbito debe aportar una mejora.','Every area must provide an improvement.'],
planGood:['Pla aprovat! Has equilibrat el pressupost, el medi ambient i la comunitat.','¡Plan aprobado! Has equilibrado el presupuesto, el medio ambiente y la comunidad.','Plan approved! You balanced the budget, environment and community.'],
allGood:['Has completat les 20 missions! La Panderola avança cap a un futur més sostenible.','¡Has completado las 20 misiones! La Panderola avanza hacia un futuro más sostenible.','You completed all 20 missions! La Panderola is moving towards a more sustainable future.'],
missionLabel:['Missions','Misiones','Missions'],progressLabel:['Progrés de missions','Progreso de misiones','Mission progress'],areas:['àmbits','ámbitos','areas'],items:['residus','residuos','items'],ods:['ODS','ODS','SDG'],done:['Classificat','Clasificado','Sorted']
};
const ods=['12','12','12','11 · 12','12','12','6','7','12','12','11 · 13','11','11 · 12','11 · 13','11 · 13','11 · 15','7 · 13','11 · 12','11 · 13','11 · 12 · 13'];
const key='edulab.ecolab.v1';let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
let lang=[0,1,2].includes(saved.lang)?saved.lang:0,level=Number.isInteger(saved.level)&&saved.level>=0&&saved.level<L.length?saved.level:0;
const solved=new Set(Array.isArray(saved.solved)?saved.solved.filter(n=>Number.isInteger(n)&&n>=0&&n<L.length):[]);
let state,showHint=false,msg='ready',badBin='',drafts={};
const row=()=>L[level],loc=x=>x[lang],t=k=>words[k]?.[lang]??k;
const el=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a;};
function save(){try{localStorage.setItem(key,JSON.stringify({lang,level,solved:[...solved]}));}catch{}}
function fresh(l){return l.type==='sort'?{placed:Array(l.items.length).fill(false),selected:0,passed:false}:{choices:Array(l.groups.length).fill(-1),passed:false};}
function go(i){if(i<0||i>=L.length)return;if(state)drafts[level]=state;level=i;state=drafts[i]||fresh(row());showHint=false;badBin='';msg=state.passed?'success':'ready';save();render();}
function mark(){state.passed=true;solved.add(level);save();msg='success';renderLevels();}
function renderLevels(){
 $('levels').replaceChildren();for(let group=0;group<4;group++){const g=el('div','level-group');g.setAttribute('aria-label',loc(words.stages[group]));for(let i=group*5;i<group*5+5;i++){const b=el('button','level'+(solved.has(i)?' done':'')+(i===level?' current':''),String(i+1));b.type='button';b.setAttribute('aria-label',t('mission')+' '+(i+1)+': '+loc(L[i].title)+(solved.has(i)?' ✓':''));if(i===level)b.setAttribute('aria-current','step');if(solved.has(i))b.append(el('span','mark','✓'));b.onclick=()=>go(i);g.append(b);}$('levels').append(g);}
 $('progressText').textContent=solved.size+' / '+L.length;$('progressBar').style.width=(solved.size/L.length*100)+'%';$('progress').setAttribute('aria-valuenow',solved.size);$('progress').setAttribute('aria-label',t('progressLabel'));
 $('stage').textContent=loc(words.stages[Math.floor(level/5)]);$('completedBadge').hidden=!solved.has(level);
}
function sortedCount(){return state.placed.filter(Boolean).length;}
function renderSort(){
 const l=row();$('objects').replaceChildren();l.items.forEach((item,i)=>{
 const b=el('button','object'+(state.placed[i]?' done':'')+(state.selected===i&&!state.placed[i]?' active':''));
 b.type='button';b.disabled=state.placed[i];b.dataset.item=i;b.setAttribute('aria-pressed',String(state.selected===i&&!state.placed[i]));b.setAttribute('aria-label',loc(item.label)+(state.placed[i]?' · '+t('done'):''));
 b.append(el('span','emoji',item.icon),el('span','',loc(item.label)));if(state.placed[i])b.append(el('span','done-mark','✓'));
 b.onclick=()=>{state.selected=i;badBin='';msg='ready';renderSort();renderFeedback();};$('objects').append(b);
 });
 $('sortCount').textContent=sortedCount()+' / '+l.items.length;
 const index=state.selected;
 $('selectedObject').textContent=index<0?t('allSorted'):t('selected')+': '+l.items[index].icon+' '+loc(l.items[index].label);
 $('bins').replaceChildren();l.bins.forEach(k=>{
 const bin=B[k],b=el('button','bin');b.type='button';b.style.setProperty('--bin',bin.color);b.dataset.bin=k;b.disabled=index<0;b.setAttribute('aria-label',loc(bin.name));b.title=loc(bin.hint);
 b.append(el('span','bin-graphic',bin.icon),el('span','bin-name',loc(bin.name)));
 const placed=el('div','bin-items');placed.setAttribute('aria-hidden','true');
 l.items.forEach((item,i)=>{if(state.placed[i]&&item.bin===k)placed.append(el('span','',item.icon));});if(!placed.children.length)placed.append(el('span','','—'));
 b.append(placed);if(badBin===k){b.style.outline='3px solid #c46b50';b.style.outlineOffset='2px';}
 b.onclick=()=>{const i=state.selected;if(i<0||state.placed[i])return;if(E.sortCorrect(l,i,k)){state.placed[i]=true;state.selected=state.placed.findIndex(x=>!x);badBin='';msg='sortGood';if(state.selected===-1)mark();}else{badBin=k;msg='sortWrong';}renderSort();renderFeedback();};$('bins').append(b);
 });
}
function score(label,v,target,maximize,ok){const a=el('div','score'+(maximize&&ok?' ok':!maximize&&v>target?' over':''));a.append(el('span','score-label',t(label)));const val=el('div','score-value');val.append(el('strong','',String(v)),el('span','','/ '+target+' '+t(maximize?'min':'max')+(ok?' ✓':'')));a.append(val);const meter=el('div','meter'),inner=el('div');inner.style.width=Math.max(0,Math.min(100,v/target*100))+'%';meter.append(inner);a.append(meter);return a;}
function renderScores(){
 const l=row(),s=E.evaluate(l,state.choices);$('scores').replaceChildren(score('budget',s.cost,l.budget,false,s.within),score('environment',s.eco,l.eco,true,s.ecoOK),score('community',s.social,l.social,true,s.socialOK));$('planCount').textContent=s.selected+' / '+l.groups.length+' '+t('areas');
}
function updateOptionStates(){document.querySelectorAll('.option').forEach(b=>{const on=state.choices[Number(b.dataset.group)]===Number(b.dataset.option);b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));b.querySelector('.radio').textContent=on?'✓':'';});}
function renderPlan(){
 $('groups').replaceChildren();row().groups.forEach((g,i)=>{
 const panel=el('section','group');const h=el('h3');h.append(el('span','group-no',i+1),el('span','',loc(g.label)));panel.append(h);
 g.options.forEach((o,j)=>{
 const b=el('button','option');b.type='button';b.dataset.group=i;b.dataset.option=j;
 const content=el('div');content.append(el('div','option-label',loc(o.label)));const metrics=el('div','option-metrics');
 metrics.append(el('span','chip','🪙 '+o.cost),el('span','chip eco','🌱 +'+o.eco),el('span','chip social','🤝 +'+o.social));content.append(metrics);
 b.append(el('span','option-emoji',o.icon),content,el('span','radio',''));
 b.setAttribute('aria-label',loc(g.label)+': '+loc(o.label)+', '+o.cost+' '+t('cost')+', '+o.eco+' '+t('eco')+', '+o.social+' '+t('social'));
 b.onclick=()=>{state.choices[i]=j;state.passed=false;msg='planChanged';updateOptionStates();renderScores();renderFeedback();};panel.append(b);
 });$('groups').append(panel);
 });updateOptionStates();renderScores();
}
function renderFeedback(){
 const sort=row().type==='sort',target=sort?$('sortFeedback'):$('feedback');$('feedback').hidden=sort;
 target.className='feedback'+(msg==='success'||msg==='sortGood'?' success':msg==='sortWrong'||msg==='fail'?' error':'');
 let text='';
 if(msg==='success')text=solved.size===L.length?t('allGood'):sort?t('allSorted'):t('planGood');
 else if(msg==='ready')text=t(sort?'sortReady':'planReady');
 else if(msg==='sortWrong')text=t('sortWrong')+' '+(badBin?loc(B[badBin].hint):'');
 else if(msg==='fail'){const d=E.evaluate(row(),state.choices);text=[!d.complete?'missing':null,!d.within?'over':null,!d.ecoOK?'lowEco':null,!d.socialOK?'lowSocial':null,d.complete&&!d.improvedOK?'noImprove':null].filter(Boolean).map(t).join(' ');}
 else text=t(msg);
 target.textContent=text;$('check').hidden=sort;$('next').hidden=!state.passed||level===L.length-1;
}
function updateHint(){$('hintText').hidden=!showHint;$('hintText').textContent=loc(row().hint);$('hint').textContent=t(showHint?'hideHint':'hint');$('hint').setAttribute('aria-expanded',String(showHint));}
function render(){
 document.documentElement.lang=['ca','es','en'][lang];$('lang').value=lang;
 for(const id of ['langLabel','subtitle','journeyTitle','completedBadge','wagonTitle','wagonHelp','binTitle','binHelp','sortNote','scoreTitle','scoreNote','planNote','reset','check','next','guideTitle','guideNote'])$(id).textContent=t(id);
 $('journey').setAttribute('aria-label',t('missionLabel'));$('scoreboard').setAttribute('aria-label',t('scoreTitle'));
 $('guideSteps').replaceChildren(...words.guideSteps.map(s=>el('li','',loc(s))));
 $('missionTag').textContent=t('mission')+' '+String(level+1).padStart(2,'0');$('ods').textContent=t('ods')+' '+ods[level];$('title').textContent=loc(row().title);$('goal').textContent=loc(row().goal);
 const sort=row().type==='sort';$('sortView').hidden=!sort;$('planView').hidden=sort;renderLevels();updateHint();if(sort)renderSort();else renderPlan();renderFeedback();
}
$('lang').onchange=()=>{lang=Number($('lang').value);save();render();};
$('hint').onclick=()=>{showHint=!showHint;updateHint();};
$('reset').onclick=()=>{state=fresh(row());drafts[level]=state;showHint=false;badBin='';msg='ready';render();};
$('check').onclick=()=>{if(row().type!=='plan')return;const r=E.evaluate(row(),state.choices);if(r.pass)mark();else{state.passed=false;msg='fail';}renderScores();renderFeedback();};
$('next').onclick=()=>{if(state.passed)go(level+1);};
go(level);
})();
