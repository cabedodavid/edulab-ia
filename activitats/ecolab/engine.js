(function(root,factory){const v=factory();if(typeof module==='object'&&module.exports)module.exports=v;else root.EcoEngine=v;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
function evaluate(level,choices){
 const totals={cost:0,eco:0,social:0,selected:0,improved:0};
 for(let i=0;i<level.groups.length;i++){const o=level.groups[i].options[choices[i]];if(!o||!Number.isInteger(choices[i]))continue;totals.cost+=o.cost;totals.eco+=o.eco;totals.social+=o.social;totals.selected++;if(o.eco>0&&o.social>0)totals.improved++;}
 const complete=totals.selected===level.groups.length,within=totals.cost<=level.budget,ecoOK=totals.eco>=level.eco,socialOK=totals.social>=level.social,improvedOK=totals.improved===level.groups.length;
 return {...totals,complete,within,ecoOK,socialOK,improvedOK,pass:complete&&within&&ecoOK&&socialOK&&improvedOK};
}
function solutions(level){const out=[];function go(choices){if(choices.length===level.groups.length){if(evaluate(level,choices).pass)out.push(choices);return;}for(let i=0;i<level.groups[choices.length].options.length;i++)go([...choices,i]);}go([]);return out;}
function sortCorrect(level,index,bin){return level.type==='sort'&&level.items[index]?.bin===bin;}
return {evaluate,solutions,sortCorrect};
});
