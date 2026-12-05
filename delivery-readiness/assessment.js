import {SECTIONS,QUESTIONS,EXAMPLES,ANSWERS,URGENCY,INDUSTRIES,SIZES,SCORE_MAX,COMMENT_MAX,QUALIFIER,NO_STRENGTHS,score} from "./data.js";
// Web3Forms access key for the assessment form (public by design). Delivers to info@akhivex.com.
const KEY="a0b14bf3-e349-4854-8eeb-ae8c82c61865";
// Shared hCaptcha site key used by Web3Forms (free plan).
const HCAPTCHA="50b2fe65-b00b-4b9e-ad62-3ba471098be2";
const N=QUESTIONS.length;
const $=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const SK="akhivex-delivery-readiness-v1";
let S={answers:Array(N).fill(null),comments:Array(N).fill(""),c:{},sent:null},token="",widget=null,busy=false;
try{const o=JSON.parse(sessionStorage.getItem(SK)||"{}");S={...S,...o};if(!Array.isArray(S.answers)||S.answers.length!==N)S.answers=Array(N).fill(null);if(!Array.isArray(S.comments)||S.comments.length!==N)S.comments=Array(N).fill("")}catch{}
const save=()=>{try{sessionStorage.setItem(SK,JSON.stringify(S))}catch{}};
const input=(k,label,type,req,max,auto)=>`<div class="field"><label for="${k}">${label}${req?" *":" (optional)"}</label><input id="${k}" name="${k}" type="${type}" maxlength="${max}" autocomplete="${auto}" value="${esc(S.c[k]||"")}" ${req?"required":""}></div>`;
const select=(k,label,list)=>`<div class="field"><label for="${k}">${label} (optional)</label><select id="${k}" name="${k}"><option value="">Select…</option>${list.map(o=>`<option ${S.c[k]===o?"selected":""}>${esc(o)}</option>`).join("")}</select></div>`;
const L=["A","B"];
function progress(){const n=S.answers.filter(Boolean).length;$("prog").value=n;$("ptext").textContent=`${n} of ${N} questions answered`}
function build(){
 $("qs").innerHTML=SECTIONS.map((s,i)=>`<section class="qsec"><h2>${L[i]}. ${s.name}</h2>`+s.q.map((q,j)=>{const n=i*6+j;return `<fieldset class="q" id="fq${n}"><legend><span class="qn">${n+1}.</span> ${esc(q.t)}</legend><p class="eg">${esc(q.e)}</p><div class="seg">${Object.keys(ANSWERS).map(v=>`<label class="opt"><input type="radio" name="q${n}" value="${v}" ${S.answers[n]===v?"checked":""}><span>${ANSWERS[v]}</span></label>`).join("")}</div><label class="clab" for="c${n}">Additional comments (optional)</label><textarea id="c${n}" name="c${n}" rows="2" maxlength="${COMMENT_MAX}" dir="auto" placeholder="Add any relevant details or explain your answer…">${esc(S.comments[n]||"")}</textarea><div class="cc" id="cc${n}" aria-hidden="true">${(S.comments[n]||"").length} / ${COMMENT_MAX}</div></fieldset>`}).join("")+`</section>`).join("");
 $("details").innerHTML=`<section class="qsec"><h2>Your company and contact information</h2><p class="hint">Fields marked * are required.</p><div class="formgrid">${input("name","Full name","text",1,100,"name")}${input("email","Business email address","email",1,200,"email")}${input("company","Company name","text",1,120,"organization")}${input("jobTitle","Job title","text",0,100,"organization-title")}${select("industry","Industry",INDUSTRIES)}${select("size","Company size",SIZES)}${input("country","Country","text",0,60,"country-name")}<div class="field"><label for="urgency">When do you need to act? *</label><select id="urgency" name="urgency" required><option value="">Select…</option>${URGENCY.map(o=>`<option ${S.c.urgency===o?"selected":""}>${esc(o)}</option>`).join("")}</select></div></div><div class="hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div><label class="consent"><input type="checkbox" name="consent" ${S.c.consent?"checked":""}><span>I agree that AKHIvex may use the information provided, including my optional comments, to process my assessment and contact me regarding its results and relevant services. I will not enter confidential or sensitive information. Please refer to the <a href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a>.</span></label><div id="spambox" style="margin-top:16px"></div></section>`;
 progress();spam();
}
async function spam(){
 try{
  if(!window.hcaptcha)await new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://js.hcaptcha.com/1/api.js?render=explicit";s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)});
  if(widget===null&&$("spambox"))widget=hcaptcha.render("spambox",{sitekey:HCAPTCHA,callback:t=>token=t,"expired-callback":()=>token="","error-callback":()=>token=""});
 }catch{$("msg").textContent="The spam check could not load. Check your connection and reload the page; your answers are kept."}
}
$("form").addEventListener("input",e=>{const t=e.target;
 if(t.type==="radio"){S.answers[+t.name.slice(1)]=t.value;progress()}
 else if(t.tagName==="TEXTAREA"){const n=+t.name.slice(1);S.comments[n]=t.value;$("cc"+n).textContent=`${t.value.length} / ${COMMENT_MAX}`}
 else if(t.name&&t.name!=="website")S.c[t.name]=t.type==="checkbox"?t.checked:t.value;
 save()});
const lines=(list,f)=>list.length?list.map(f).join("\n"):"None";
function payload(){
 const c=S.c,r=score(S.answers,c.urgency),when=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
 const f=new FormData(),put=(k,v)=>f.append(k,v);
 put("access_key",KEY);put("subject","New Technology Delivery Readiness Assessment – "+c.company);put("from_name","AKHIvex Website");
 put("name",c.name);put("email",c.email);put("Company",c.company);put("Job title",c.jobTitle||"-");put("Industry",c.industry||"-");put("Company size",c.size||"-");put("Country",c.country||"-");
 put("Submitted",when);put("OUTCOME",r.outcome.name);put("DELIVERY NEED",`${r.need}/${SCORE_MAX} - ${r.needLevel}`);put("DELIVERY READINESS",`${r.ready}/${SCORE_MAX} - ${r.readyLevel}`);put("Action timeframe",c.urgency||"Not stated");
 put("Critical gaps",lines(r.critical,g=>`Q${g.n} ${ANSWERS[g.a]}: ${g.q}`));
 put("Identified gaps",lines(r.gaps,g=>`Q${g.n} ${ANSWERS[g.a]}${g.critical?" [CRITICAL]":""}: ${g.q}`));
 put("Where to start",r.actions.map((t,i)=>`${i+1}. ${t}`).join("\n")+(r.timing?"\n"+r.timing:""));
 put("All answers",QUESTIONS.map((q,i)=>`${i+1}. ${q} - ${ANSWERS[S.answers[i]]}${S.comments[i].trim()?`\n   Comment: ${S.comments[i].trim()}`:""}`).join("\n"));
 put("Comments",lines(QUESTIONS.map((q,i)=>({n:i+1,t:S.comments[i].trim()})).filter(x=>x.t),x=>`Q${x.n}: ${x.t}`));
 put("h-captcha-response",token);
 return f;
}
function fail(msg,el){$("msg").textContent=msg;if(el){el.scrollIntoView({block:"center"});el.focus({preventScroll:true})}}
$("form").addEventListener("submit",async e=>{
 e.preventDefault();if(busy)return;$("msg").textContent="";
 const miss=S.answers.findIndex(x=>!x);
 if(miss>-1)return fail(`Please answer question ${miss+1}.`,document.querySelector(`[name=q${miss}]`));
 const bad=[...$("details").querySelectorAll("input[required],select[required]")].find(x=>!x.value.trim()||!x.checkValidity());
 if(bad)return fail(bad.type==="email"?"Please enter a valid email address.":"Please complete the required fields.",bad);
 if(!S.c.consent)return fail("Please accept the privacy consent.",document.querySelector("[name=consent]"));
 if(e.target.elements.website.value)return fail("Submission rejected.");
 if(!token)return fail("Please complete the spam check, then submit.",$("spambox"));
 if(KEY.startsWith("PASTE"))return fail("The assessment is not configured yet. Please email info@akhivex.com.");
 busy=true;const b=$("submit");b.disabled=true;b.textContent="Submitting…";
 try{
  const res=await fetch("https://api.web3forms.com/submit",{method:"POST",body:payload(),signal:AbortSignal.timeout(30000)});
  const out=await res.json().catch(()=>({}));if(!res.ok||!out.success)throw new Error(out.message||"");
  S.sent={date:new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})};save();results(true);
 }catch(err){$("msg").textContent="We could not send your assessment. Please check your connection and try again, or email info@akhivex.com. Your answers are kept.";token="";if(window.hcaptcha&&widget!==null)try{hcaptcha.reset(widget)}catch{}b.textContent="Submit Assessment"}
 busy=false;b.disabled=false;
});
function results(focus){
 const c=S.c,r=score(S.answers,c.urgency),o=r.outcome,cta="Discuss Your Technology Delivery Needs";
 $("intro").hidden=$("form").hidden=true;const el=$("results");el.hidden=false;
 const det=[["Company",c.company],["Name",c.name],["Email",c.email],["Job title",c.jobTitle],["Industry",c.industry],["Company size",c.size],["Country",c.country],["Date",S.sent.date]].filter(x=>x[1]);
 const bar=(name,n,lv)=>`<div class="bar"><span>${name}: <strong>${lv}</strong></span><strong>${n} / ${SCORE_MAX}</strong><i aria-hidden="true"><b class="mid" style="width:${n/SCORE_MAX*100}%"></b></i></div>`;
 const list=(l,f)=>`<ul>${l.map(f).join("")}</ul>`;
 el.innerHTML=`<div class="printhead"><strong>AKHIvex</strong> · Technology Consulting &amp; Delivery Readiness Assessment Report · akhivex.com · info@akhivex.com</div>
 <h2 tabindex="-1">Your Technology Delivery Readiness Results</h2><p>Here is what your answers say about your need for delivery support, your readiness and where to start.</p>
 <p class="hint noprint">Your assessment has been sent to AKHIvex. Save your report below to keep a copy.</p>
 <dl class="det">${det.map(([k,v])=>`<div><dt>${k}</dt><dd dir="auto">${esc(v)}</dd></div>`).join("")}</dl>
 <h3>Assessment summary</h3><div class="band">${o.name}</div><p>${o.text}</p>
 ${bar("Technology consulting &amp; delivery need",r.need,r.needLevel)}${bar("Technology delivery readiness",r.ready,r.readyLevel)}
 <p><strong>Action timeframe:</strong> ${esc(c.urgency||"Not stated")}</p>
 ${r.critical.length?`<div class="warn"><strong>Critical gaps</strong><p class="hint">Management sponsorship, a clear scope and available budget are essential to a successful delivery engagement.</p>${list(r.critical,g=>`<li><strong>Q${g.n} (${ANSWERS[g.a]}):</strong> ${esc(g.q)}</li>`)}</div>`:""}
 <div class="actions noprint"><button type="button" class="btn" id="dl">Download My Report (PDF)</button><a class="btn light" href="/#contact" target="_blank" rel="noopener">${cta}</a></div><p id="dlmsg" class="hint noprint" role="status">The report opens your browser’s print window. Choose “Save as PDF” as the destination.</p>
 <h3>Key strengths</h3>${r.strengths.length?list(r.strengths,g=>`<li>${g.s}</li>`):`<p>${NO_STRENGTHS}</p>`}
 <h3>Gaps summary</h3><p>${r.summary}</p>
 <h3>Where to start</h3><ol>${r.actions.map(t=>`<li>${t}</li>`).join("")}</ol>${r.timing?`<p>${r.timing}</p>`:""}
 <h3>What happens next</h3><p>AKHIvex will review your submitted assessment and contact you within 1 business day to arrange a short discussion.</p>
 <h3>Your answers and comments</h3><div class="answers">${SECTIONS.map((s,i)=>`<h4>${L[i]}. ${s.name}</h4>`+s.q.map((q,j)=>{const n=i*6+j,t=S.comments[n].trim();return `<div class="ans"><div><span>${n+1}. ${esc(q.t)}</span><b>${ANSWERS[S.answers[n]]}</b></div>${t?`<p class="cm" dir="auto"><em>Comment:</em> ${esc(t)}</p>`:""}</div>`}).join("")).join("")}</div>
 <p class="hint">${QUALIFIER}</p>
 <div class="cta"><h3>You’ve Taken a Smart First Step</h3><p>Understanding your technology delivery needs and readiness is an important first step toward successful project execution. Acting on what you’ve learned is what moves your organization forward.</p><p>You don’t have to do it alone. Move forward with AKHIvex, and we’ll help you turn your priorities into practical next steps.</p><p class="noprint">Prefer to start now? Get in touch.</p><a class="btn noprint" href="/#contact" target="_blank" rel="noopener">${cta}</a><p class="noprint">Or email us at <a href="mailto:info@akhivex.com">info@akhivex.com</a></p><p class="printonly">Contact: info@akhivex.com</p></div>
 <p class="noprint"><button type="button" class="btn light" id="again" style="margin-top:18px">Start a new assessment</button></p>`;
 const title=document.title;
 $("dl").onclick=()=>{document.title="AKHIvex-Technology-Delivery-Readiness-Report";window.print()};
 addEventListener("afterprint",()=>{document.title=title});
 $("again").onclick=()=>{try{sessionStorage.removeItem(SK)}catch{}location.reload()};
 if(focus){el.querySelector("h2").focus({preventScroll:true});$("app").scrollIntoView()}
}
if(S.sent)results();else{$("form").hidden=false;build()}
