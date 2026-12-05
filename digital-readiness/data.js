export const SECTIONS = [
 {name:"Digital Transformation Need", q:[
  {t:"Does routine work still depend on paper, email chasing or Excel files?", e:"Example: a purchase approval waits days for a signature.", s:"Routine work does not depend on paper, email chasing or Excel files", g:"manual routine work", r:"Map the most time-consuming manual process and set what a digital version must improve."},
  {t:"Do staff re-enter or reconcile data because systems aren’t connected?", e:"Example: finance retypes sales orders from the CRM.", s:"Systems share data without re-entry or manual reconciliation", g:"disconnected systems", r:"List where data is re-entered and prioritize the most costly integration."},
  {t:"Has a needed change been delayed or dropped because a current system couldn’t support it?", e:"Example: adding online payment needs a costly workaround.", s:"Current systems support the changes you need", g:"system limitations", r:"Identify the systems blocking change and compare upgrade, integration and replacement options."},
  {t:"Do customers or employees have to follow up, call or visit to complete simple requests?", e:"Example: a salary certificate takes three days.", s:"Simple requests are completed without follow-ups, calls or visits", g:"slow or complex service journeys", r:"Pick one high-volume request and redesign it from start to finish."},
  {t:"Do management reports take days to prepare, or produce disputed figures?", e:"Example: two departments report different sales totals.", s:"Management reports are timely and trusted", g:"slow or disputed reporting", r:"Agree the key management figures, their source and their owner."},
  {t:"Has a business goal or new service been held back because you couldn’t deliver it digitally in time?", e:"Example: a new product launch slips by months.", s:"Digital capability is keeping pace with business goals", g:"business goals held back by digital capability", r:"Choose the most important held-back goal and define what is needed to deliver it."}]},
 {name:"Digital Transformation Readiness", q:[
  {t:"Is there a named senior leader who will own the transformation and resolve cross-department conflicts?", e:"Example: they chair a monthly review and make decisions.", s:"A named senior leader to own the transformation", g:"senior ownership", r:"Name a senior owner and agree their decision role and review rhythm."},
  {t:"Have you agreed what must improve, with a measurable target and date?", e:"Example: cut onboarding from five days to one by year end.", s:"Agreed improvements with measurable targets and dates", g:"measurable objectives", r:"Agree one to three measurable targets with dates."},
  {t:"Will the owners of affected processes give time to review and redesign them?", e:"Example: a department head joins weekly workshops.", s:"Process owners ready to give time to redesign", g:"process owner participation", r:"Name the process owners and reserve their time for redesign sessions."},
  {t:"Do you have a current list of main systems, their support owners and connections?", e:"Example: one sheet showing systems, vendors and integrations.", s:"A current view of main systems, owners and connections", g:"visibility of systems and data", r:"Create a one-page list of main systems, data sources, support owners and connections."},
  {t:"Is there an approved or planned budget, with people assigned to deliver?", e:"Example: a project lead, business users and a supplier if needed.", s:"Budget and delivery people approved or planned", g:"delivery resources", r:"Agree an indicative budget, a project lead and the skills to bring in."},
  {t:"Is someone responsible for getting staff to adopt new ways of working?", e:"Example: they plan training and retire the old spreadsheet.", s:"A named person responsible for staff adoption", g:"ownership of staff adoption", r:"Name an adoption owner and plan communication, training and retirement of old methods."}]}
];
const ALL=SECTIONS.flatMap(s=>s.q);
export const QUESTIONS = ALL.map(x=>x.t);
export const EXAMPLES = ALL.map(x=>x.e);
export const ANSWERS = {yes:"Yes",partially:"Partially",no:"No"};
export const CRITICAL = [7,8,11];
export const URGENCY = ["Immediately – Within 1 month","Short term – Within 3 months","Medium term – Within 6 months","Long term – Within 12 months","Exploring options – No defined timeline yet"];
export const INDUSTRIES = ["Banking & Fintech","Government","Insurance","Telecom","Healthcare","Retail","Energy","Technology","Education","Other"];
export const SIZES = ["1–50 employees","51–250 employees","251–1,000 employees","More than 1,000 employees"];
export const SCORE_MAX = 12, COMMENT_MAX = 500;
export const QUALIFIER = "This is an initial guidance and readiness evaluation, not a formal digital transformation audit or technical certification.";
const OUTCOMES = {
 move:{name:"Ready to Move Forward",text:"Your answers show a strong need for digital transformation and strong foundations to deliver it. The next step is to agree the scope and the first initiative.",crit:"Your answers show a strong need for digital transformation and several strong foundations. Settle the critical gaps below at the start, then agree the scope and the first initiative."},
 gaps:{name:"Transformation Needed – Address Readiness Gaps",text:"Your answers show a strong need for digital transformation. Closing the readiness gaps is a practical first step, and we can work through it together."},
 targeted:{name:"Targeted Digital Improvement",text:"Your answers point to specific areas where digital improvement can add value. Starting with the most valuable ones keeps the effort focused."},
 foundation:{name:"Targeted Digital Improvement",text:"Your answers point to specific areas for digital improvement. We can put the foundations in place together as the first step, before any major transformation initiative."},
 validate:{name:"Validate Priorities Before Committing to Transformation",text:"Your answers do not point to a broad need for transformation. A short discussion can confirm which priorities would justify a digital investment."}};
const CRIT_NOTE = " Please settle the critical gaps below at the start.";
export const NO_STRENGTHS = "Your answers give us a clear starting point for building strengths together.";
const VALIDATE = "Confirm with management which business priority would justify a digital change.";
const FALLBACK = ["Agree the first initiative, its scope and its owner.","Set the starting measures you will use to show improvement."];
const PTS = {yes:2,partially:1,no:0};
const join = l => l.length<2?l.join(""):l.slice(0,-1).join(", ")+" and "+l[l.length-1];
function summary(order){
 if(!order.length)return "No major concerns came out of your answers. We can help you keep that position as your plans move into action.";
 const top=order.slice(0,3), strong=top.filter(g=>g.a===(g.n<=6?"yes":"no")).map(g=>g.g), part=top.filter(g=>g.a==="partially").map(g=>g.g), t=[];
 if(strong.length)t.push(`To move forward with confidence, ${strong.length>1?"the first areas to address are":"the first area to address is"} ${join(strong)}.`);
 if(part.length)t.push(`It is ${strong.length?"also ":""}worth giving attention to ${join(part)}.`);
 if(order.length>top.length)t.push("Your full answers below show the other areas we can look at together.");
 return t.join(" ");
}
function timing(u){
 const i=URGENCY.indexOf(u);
 return i<0?"":i<2?"Given your timeframe, start with a focused first step on the top priority.":i<4?"Your timeframe allows you to build a phased roadmap.":"While you explore options, begin with a discovery discussion.";
}
export const level = n => n<=4?"Low":n<=8?"Moderate":"High";
export function score(a,urgency){
 const sum=l=>l.reduce((s,x)=>s+(PTS[x]||0),0);
 const need=sum(a.slice(0,6)), ready=sum(a.slice(6,12));
 const key=need<=4?"validate":need>=9?(ready>=9?"move":"gaps"):(ready>=5?"targeted":"foundation");
 const items=a.map((x,i)=>({...ALL[i],n:i+1,a:x,q:ALL[i].t,critical:CRITICAL.includes(i+1)}));
 const isGap=g=>g.n<=6?g.a!=="no":g.a!=="yes";
 const rank=g=>(g.critical?0:g.n>6?2:4)+(g.a==="partially"?1:0);
 const gaps=items.filter(isGap), order=[...gaps].sort((x,y)=>rank(x)-rank(y)||x.n-y.n);
 const strengths=items.filter(g=>!isGap(g)).sort((x,y)=>(x.n<=6)-(y.n<=6)||x.n-y.n);
 const critical=order.filter(g=>g.critical);
 const rg=order.find(g=>g.n>6), ng=order.find(g=>g.n<=6);
 const first=need<=4?[VALIDATE,(rg||ng)?.r]:[rg?.r,ng?.r];
 const actions=[...new Set([...first,...order.map(g=>g.r),...FALLBACK].filter(Boolean))].slice(0,2);
 const o=OUTCOMES[key], text=!critical.length?o.text:o.crit||o.text+CRIT_NOTE;
 return {need,ready,needLevel:level(need),readyLevel:level(ready),key,outcome:{name:o.name,text},gaps,order,strengths,critical,actions,timing:timing(urgency),summary:summary(order)};
}
