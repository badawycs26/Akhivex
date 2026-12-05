export const SECTIONS = [
 {name:"Business Objectives and Processes", short:"Business", q:[
  {t:"Has your organization identified business processes or activities that could benefit from automation, better data analysis or AI?", e:"Examples: preparing manual reports, answering routine customer questions, entering data from documents."},
  {t:"Are the key business processes you want to improve documented and understood by the people responsible for them?", e:"Example: a process map, a checklist or a written procedure that staff follow."},
  {t:"Can your organization define measurable business outcomes for improving these processes, such as reducing costs, saving time or improving service quality?", e:"Example: cut report preparation from two days to two hours, or reduce errors by a third."}],
  rec:"Choose one or two time-consuming processes, document how they work today, and set a measurable target such as hours saved, cost reduced or fewer errors."},
 {name:"Data Readiness", short:"Data", q:[
  {t:"Is the business data required to improve these processes available in digital formats?", e:"Example: records kept in a business system, database or spreadsheet rather than only on paper."},
  {t:"Is the available data sufficiently accurate, complete and up to date to support business decisions?", e:"Example: customer or sales figures that staff can use without correcting them by hand first."},
  {t:"Does your organization know who owns its key business data and who is authorized to access it?", e:"Example: you can say who decides who may see customer, financial or employee records."}],
  rec:"Move the data for those processes into digital form, fix accuracy and completeness problems, and agree who owns the data and who may access it."},
 {name:"Technology Readiness", short:"Technology", q:[
  {t:"Can your existing business systems provide access to the data needed for reporting, automation or future AI solutions?", e:"Example: your accounting, sales or HR system can export data or connect to other tools."},
  {t:"Does your current IT environment have the capacity to support additional digital solutions, integrations or cloud-based services?", e:"Example: enough network capacity, licences and technical support to add a new tool or cloud service."},
  {t:"Are appropriate cybersecurity, access control and data protection measures in place when introducing new technology?", e:"Example: individual logins, backups, a security check before using a new tool."}],
  rec:"Check what your key systems can share, confirm that your IT environment can support new services, and put the security basics in place before adding new tools."},
 {name:"Organization and Implementation Readiness", short:"Organization", q:[
  {t:"Is there a senior manager willing to sponsor and support initiatives that improve business processes through technology?", e:"Example: a manager who would approve time and a small budget for a trial."},
  {t:"Can your business and IT teams work together to implement new solutions and adapt existing processes?", e:"Example: business and IT staff have already worked together on a system or process change."},
  {t:"Does your organization have a defined process for evaluating and approving new technology solutions, including AI, before they are introduced into business operations?", e:"Example: even a simple approval by one manager counts, if it is applied consistently."}],
  rec:"Name a senior sponsor, bring business and IT teams together for the first initiative, and agree a simple approval step for new technology."}
];
export const QUESTIONS = SECTIONS.flatMap(s=>s.q.map(x=>x.t));
export const EXAMPLES = SECTIONS.flatMap(s=>s.q.map(x=>x.e));
export const ANSWERS = {yes:"Yes",partially:"Partially",no:"No"};
export const CRITICAL = [6,9,12];
export const CRITICAL_NOTE = {6:"Data ownership and access",9:"Cybersecurity and data protection",12:"Approval of new technology"};
export const URGENCY = ["Within 3 months","3–6 months","6–12 months","No fixed date"];
export const INDUSTRIES = ["Banking & Fintech","Government","Insurance","Telecom","Healthcare","Retail","Energy","Technology","Education","Other"];
export const SIZES = ["1–50 employees","51–250 employees","251–1,000 employees","More than 1,000 employees"];
export const MAX = 24, SECTION_MAX = 6, COMMENT_MAX = 500;
const BANDS = [
 {max:8,name:"Early Foundations",head:"Your AI Transformation Starts Here",text:"Your organization has an opportunity to build the foundations for AI adoption. Don’t let current gaps delay progress. AKHIvex can help you establish the right foundations, identify practical opportunities and start your AI transformation."},
 {max:16,name:"Developing Readiness",head:"You’re Ready to Take the Next Step",text:"Your organization already has some important foundations in place. Let’s address the remaining gaps, identify high-value AI opportunities and turn your readiness into practical implementation."},
 {max:24,name:"Strong Foundations",head:"Let’s Turn Your Readiness into Results",text:"Your organization has strong foundations for AI adoption. Now is the time to identify the right opportunities, prioritize implementation and accelerate your AI transformation with measurable business outcomes."}];
export const QUALIFIER = "These results are an indicative self-assessment based on your answers. They are not an audit, certification or compliance opinion.";
export const ALL_FULL = "All four areas scored full marks. Choose one or two valuable use cases and plan a small, practical pilot, keeping data ownership, security and technology approval in place as you grow.";
const TIE = [1,2,3,0];
const PTS = {yes:2,partially:1,no:0};
const AREA = ["identifying the processes that could benefit","documentation of your key processes","measurable business outcomes","availability of data in digital form","data accuracy and completeness","data ownership and access","access to data in your business systems","IT capacity for new solutions","cybersecurity and data protection","senior sponsorship","cooperation between business and IT teams","approval of new technology"];
const join = l => l.length<2?l.join(""):l.slice(0,-1).join(", ")+" and "+l[l.length-1];
function summary(gaps){
 if(!gaps.length)return "No major concerns came out of your answers. We can help you keep that position as your plans move into action.";
 const top=[...gaps].sort((x,y)=>y.critical-x.critical||(x.a==="no"?0:1)-(y.a==="no"?0:1)||x.n-y.n).slice(0,3);
 const no=top.filter(g=>g.a==="no").map(g=>AREA[g.n-1]), part=top.filter(g=>g.a==="partially").map(g=>AREA[g.n-1]), t=[];
 if(no.length)t.push(`To move forward with confidence, ${no.length>1?"the first areas to address are":"the first area to address is"} ${join(no)}.`);
 if(part.length)t.push(`There is ${no.length?"also ":""}room to strengthen ${join(part)}.`);
 if(gaps.length>top.length)t.push("Your full answers below show the other areas we can look at together.");
 t.push("These are common starting points, and we can work through them with you.");
 return t.join(" ");
}
export function score(a){
 const points=a.map(x=>PTS[x]||0), total=points.reduce((s,p)=>s+p,0);
 const sections=SECTIONS.map((s,i)=>points.slice(i*3,i*3+3).reduce((x,p)=>x+p,0));
 const gaps=a.map((x,i)=>({n:i+1,q:QUESTIONS[i],a:x,critical:CRITICAL.includes(i+1)})).filter(g=>g.a!=="yes");
 const order=[0,1,2,3].filter(i=>sections[i]<SECTION_MAX).sort((x,y)=>sections[x]-sections[y]||TIE.indexOf(x)-TIE.indexOf(y));
 return {summary:summary(gaps),total,sections,band:BANDS.find(b=>total<=b.max),gaps,critical:gaps.filter(g=>g.critical),recs:order.map(i=>({area:SECTIONS[i].name,score:sections[i],text:SECTIONS[i].rec})),allFull:order.length===0};
}
