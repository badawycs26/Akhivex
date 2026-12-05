export const SECTIONS = [
 {name:"Strategic Need", q:[
  {t:"Does your organization have clear long-term business direction and objectives?", e:"Example: leaders can state where the business should be in three years.", s:"Clear long-term direction and objectives", r:"Agree where the business should be in three years and set a few clear objectives."},
  {t:"Do you have a documented and up-to-date business or technology strategy?", e:"Example: a written plan reviewed in the last 12 months.", s:"A documented, current strategy", r:"Put your direction in a short written strategy, or review and update the one you have."},
  {t:"Are technology investments clearly linked to business objectives?", e:"Example: each major system or project supports a named goal.", s:"Technology investments linked to objectives", r:"List major technology spending and projects and match each one to a business objective."},
  {t:"Are your priorities clear and turned into actionable initiatives?", e:"Example: a short list of initiatives with owners and timelines.", s:"Clear priorities turned into initiatives", r:"Choose the top priorities and turn each into an initiative with an owner and a timeline."},
  {t:"Can you measure performance and track progress against your objectives?", e:"Example: a few targets that are reviewed regularly.", s:"Progress measured against objectives", r:"Pick a few measurable targets and review progress against them regularly."},
  {t:"Are you facing a significant challenge, growth plan, transformation or strategic decision where external expertise would help?", e:"Example: entering a new market, a major system change or a restructuring.", s:"A significant challenge, plan or decision", r:""}]},
 {name:"Strategic Readiness", q:[
  {t:"Is leadership committed to taking part in developing the strategy?", e:"Example: a senior sponsor will attend working sessions.", s:"Leadership commitment to take part", r:"Name a senior sponsor and agree the time leadership will give to working sessions."},
  {t:"Do key decision-makers agree on the organization’s priorities?", e:"Example: department heads would name much the same top three priorities.", s:"Decision-makers aligned on priorities", r:"Hold an alignment session with key decision-makers to agree the top priorities."},
  {t:"Is reliable business information and performance data available?", e:"Example: revenue, cost and customer figures that people trust.", s:"Reliable business information and data", r:"Gather key revenue, cost, customer and operational figures and fix the most important gaps."},
  {t:"Can the relevant internal people take part in the engagement?", e:"Example: department heads can give a few hours.", s:"Internal people available to take part", r:"Identify who needs to take part and reserve their time before starting."},
  {t:"Is management committed to providing resources to implement the resulting initiatives?", e:"Example: budget and people set aside to act on the plan.", s:"Resources committed for implementation", r:"Agree an indicative budget and the people available to implement the initiatives."},
  {t:"Are you willing to set up ownership, accountability and progress reviews?", e:"Example: named owners and a monthly review.", s:"Willingness to set ownership and reviews", r:"Agree who will own each initiative and how often progress will be reviewed."}]}
];
const ALL=SECTIONS.flatMap(s=>s.q);
export const QUESTIONS = ALL.map(x=>x.t);
export const EXAMPLES = ALL.map(x=>x.e);
export const ANSWERS = {yes:"Yes",partially:"Partially",no:"No"};
export const CRITICAL = [7,8,11];
export const URGENCY = ["Within 3 months","3–6 months","6–12 months","No fixed date"];
export const INDUSTRIES = ["Banking & Fintech","Government","Insurance","Telecom","Healthcare","Retail","Energy","Technology","Education","Other"];
export const SIZES = ["1–50 employees","51–250 employees","251–1,000 employees","More than 1,000 employees"];
export const SCORE_MAX = 12, COMMENT_MAX = 500;
export const QUALIFIER = "These results are an indicative self-assessment based on your answers. They are not an audit or a certified strategic evaluation.";
const OUTCOMES = {
 engage:{name:"Ready to engage",ready:"Ready to move. Your answers suggest you are well placed to start strategic planning. Contact us to agree the scope and first steps.",head:"You’re Ready to Shape Your Strategy",text:"Your answers show a real need for strategic planning and the readiness to act on it. A focused discussion can define the scope, priorities and first steps.",cta:"Discuss Your Strategy",first:"Agree the scope, sponsor and key decisions the strategy must address."},
 scope:{name:"Start with a focused scoping discussion",ready:"Your next step: a focused start. You have a clear need and useful foundations. Contact us to agree a manageable scope and address the main gaps early.",head:"Start with a Focused Scope",text:"Your organization has a real strategic need and some of the conditions to act on it. A scoping discussion can set a manageable starting point and deal with the gaps early.",cta:"Discuss Your Strategy Scope",first:"Define a limited first scope around your most pressing priority."},
 prepare:{name:"Prepare first, with our help",ready:"Your next step: preparation. Your organization has a clear need for strategic planning. Contact us, and we’ll help you put the right foundations in place before the full strategy work.",head:"Prepare the Ground for Your Strategy",text:"Your answers show a real strategic need, but important conditions for acting on a strategy are not yet in place. AKHIvex can help you prepare before a full engagement.",cta:"Discuss How to Prepare",first:"Agree what must be in place before a full strategy engagement, starting with leadership support."},
 review:{name:"No pressing need identified",ready:"Your next step: stay on track. Your answers do not point to a pressing need for a full strategy engagement. Contact us if you would like a short review.",head:"Keep Your Strategy on Track",text:"Your answers do not point to a pressing need for a new strategy. A short review can test your current direction and confirm that execution stays on course.",cta:"Discuss a Strategy Review",first:"Review your direction and progress at least once a year, or when a major change comes up."}};
const PTS = {yes:2,partially:1,no:0};
const AREA = {1:"your long-term direction",2:"your documented strategy",3:"the link between technology investments and objectives",4:"turning priorities into initiatives",5:"the way you measure progress",7:"leadership commitment",8:"agreement on priorities among decision-makers",9:"reliable business data",10:"the availability of internal people",11:"resources for implementation",12:"ownership and progress reviews"};
const join = l => l.length<2?l.join(""):l.slice(0,-1).join(", ")+" and "+l[l.length-1];
function summary(order){
 if(!order.length)return "No major concerns came out of your answers. We can help you keep that position as your plans move into action.";
 const top=order.slice(0,3), no=top.filter(g=>g.a==="no").map(g=>AREA[g.n]), part=top.filter(g=>g.a==="partially").map(g=>AREA[g.n]);
 const t=[];
 if(no.length)t.push(`To move forward with confidence, ${no.length>1?"the first areas to address are":"the first area to address is"} ${join(no)}.`);
 if(part.length)t.push(`There is ${no.length?"also ":""}room to strengthen ${join(part)}.`);
 if(order.length>top.length)t.push("Your full answers below show the other areas we can look at together.");
 t.push("These are common starting points, and we can work through them with you.");
 return t.join(" ");
}
export const level = n => n<=4?"Low":n<=8?"Moderate":"High";
export function score(a){
 const need=a.slice(0,6).reduce((s,x,i)=>s+(i<5?2-PTS[x]:PTS[x]),0);
 const ready=a.slice(6,12).reduce((s,x)=>s+PTS[x],0);
 const key=need<=4?"review":ready>=9?"engage":ready>=5?"scope":"prepare";
 const items=a.map((x,i)=>({n:i+1,a:x,q:QUESTIONS[i],s:ALL[i].s,r:ALL[i].r,critical:CRITICAL.includes(i+1)}));
 const strengths=items.filter(g=>g.n!==6&&g.a==="yes");
 const gaps=items.filter(g=>g.n!==6&&g.a!=="yes");
 const driver=a[5]==="no"?null:items[5];
 const critical=gaps.filter(g=>g.critical);
 const order=[...gaps].sort((x,y)=>y.critical-x.critical||(x.a==="no"?0:1)-(y.a==="no"?0:1)||x.n-y.n);
 return {summary:summary(order),need,ready,needLevel:level(need),readyLevel:level(ready),key,outcome:OUTCOMES[key],strengths,gaps,driver,critical,order};
}
