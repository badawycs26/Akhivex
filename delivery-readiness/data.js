export const SECTIONS = [
 {name:"Technology Consulting & Delivery Need", q:[
  {t:"Are technology projects waiting or slipping because your team is busy keeping daily operations running?", e:"Example: the same two people handle support tickets and the new system rollout.", s:"Your team can take on projects alongside daily operations", g:"delivery capacity", r:"List active and waiting projects, who is on each, and where outside capacity is needed."},
  {t:"Has a project stalled because nobody in-house has a specific technical skill it needs?", e:"Example: the ERP must connect to a bank or government platform, and no one has built that integration.", s:"Specialist skills have not held your projects back", g:"missing specialist skills", r:"Name the skills each priority project lacks and when they are needed."},
  {t:"Is it hard to get a clear, reliable picture of where your technology projects stand?", e:"Example: management asks for a go-live date and gets three different answers.", s:"A clear, reliable view of project status", g:"project control", r:"Give each priority project one owner, a milestone plan and a short weekly status."},
  {t:"Do you find it hard to hold vendors or system integrators to what they promised?", e:"Example: the vendor says it is done, users say it does not work, and each side blames the other.", s:"Vendors and integrators are held to their commitments", g:"vendor accountability", r:"Map each vendor’s deliverables, dates and acceptance criteria, and name who signs off."},
  {t:"Is an important technology project currently late, over budget or not working as expected?", e:"Example: go-live has been moved twice, or users still run the old system alongside the new one.", s:"Important projects are on track", g:"a project needing recovery", r:"Review the troubled project: open issues, dependencies and a realistic recovery plan."},
  {t:"In the next 12 months, do you have a technology project that will need outside help to plan or deliver?", e:"Example: an ERP or CRM rollout, a data centre move, a cloud migration or a new customer app.", s:"Upcoming projects can be handled without outside help", g:"upcoming initiatives", r:"Define the next initiative’s goal, target date and the support it needs."}]},
 {name:"Technology Delivery Readiness", q:[
  {t:"Is there a named manager who can make decisions and unblock the project?", e:"Example: they can approve a scope change within days.", s:"A named manager who can decide and unblock", g:"management sponsorship", r:"Name a sponsor and agree which decisions they take."},
  {t:"Can you describe what needs to be delivered or fixed, and what success looks like?", e:"Example: “online orders reach finance without retyping by June”. Detailed specifications can come later.", s:"A clear view of what to deliver and what success looks like", g:"clear scope and objectives", r:"Write a one-page brief: problem, expected outcome, scope and target date."},
  {t:"Will your business and IT people give time to work with a delivery partner?", e:"Example: a department user joins weekly reviews and testing.", s:"Business and IT people ready to give time", g:"stakeholder availability", r:"Name the people needed and reserve their weekly time."},
  {t:"Can you share system documents and arrange approved access when needed?", e:"Example: a system list, integration details, a test environment and an access request process.", s:"System information and approved access can be provided", g:"information and access", r:"Collect key system documents and confirm how access is requested and approved."},
  {t:"Is there an approved or planned budget, with internal people assigned to support the work?", e:"Example: money in this or next year’s plan, plus a business owner and an IT contact.", s:"Budget and internal support approved or planned", g:"budget and internal resources", r:"Agree an indicative budget, a business owner and the internal support."},
  {t:"Have you agreed, or are you ready to agree, how progress, issues and sign-off will be handled with a partner?", e:"Example: a weekly status meeting, a named person for escalations and written acceptance criteria.", s:"A readiness to agree reporting, escalation and sign-off", g:"delivery governance", r:"Agree reporting, escalation and acceptance rules before work starts."}]}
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
export const QUALIFIER = "This is an initial guidance and readiness evaluation, not a formal technical audit, project delivery audit or certification.";
const OUTCOMES = {
 move:{name:"Ready to Engage a Delivery Partner",text:"Your answers show a strong need for technology delivery support and strong foundations to work with a partner. The next step is to agree the scope and the first priority.",crit:"Your answers show a strong need for technology delivery support and several strong foundations. Settle the critical gaps below at the start, then agree the scope and the first priority."},
 gaps:{name:"Delivery Support Needed – Address Readiness Gaps",text:"Your answers show a strong need for technology delivery support. Closing the readiness gaps is a practical first step, and we can work through it together."},
 targeted:{name:"Targeted Technology Consulting & Delivery Support",text:"Your answers point to specific areas where consulting or delivery support can add value. Starting with the most important one keeps the engagement focused."},
 foundation:{name:"Targeted Technology Consulting & Delivery Support",text:"Your answers point to specific areas for support. We can put the foundations in place together as the first step, before a wider engagement."},
 validate:{name:"Validate Technology Delivery Priorities Before Engaging",text:"Your answers do not point to a broad need for external delivery support. A short discussion can confirm which priorities would justify an engagement."}};
const CRIT_NOTE = " Please settle the critical gaps below at the start.";
export const NO_STRENGTHS = "Your answers give us a clear starting point for building strengths together.";
const VALIDATE = "Confirm with management which technology priority would justify external support.";
const FALLBACK = ["Agree the first initiative, its scope and its owner.","Agree how delivery progress will be measured."];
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
 return i<0?"":i<2?"Given your timeframe, start with a focused first step on the top priority.":i<4?"Your timeframe allows you to build a phased delivery plan.":"While you explore options, begin with a discovery discussion.";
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
