/* Contact form -> email, via Web3Forms (https://web3forms.com).
   1) Get a free access key at web3forms.com using the inbox that should receive enquiries.
   2) Paste it below. Until then the form falls back to opening the visitor's email app. */
(function(){
var KEY="8df9b1c0-64c8-4e8c-bad7-4988f7ed96df";
var M={
en:{sending:"Sending…",ok:"Thank you. Your message was sent and we will reply soon.",err:"Sorry, something went wrong. Please email info@akhivex.com."},
ar:{sending:"جارٍ الإرسال…",ok:"شكراً لكم. تم إرسال رسالتكم وسنرد عليكم قريباً.",err:"عذراً، حدث خطأ. يرجى مراسلتنا على info@akhivex.com."},
fr:{sending:"Envoi en cours…",ok:"Merci. Votre message a bien été envoyé et nous vous répondrons rapidement.",err:"Désolé, une erreur est survenue. Écrivez-nous à info@akhivex.com."}};
var C=[["SA",966],["AE",971],["KW",965],["QA",974],["BH",973],["OM",968],["EG",20],["JO",962],["LB",961],["IQ",964],["SY",963],["PS",970],["YE",967],["SD",249],["LY",218],["TN",216],["DZ",213],["MA",212],["TR",90],["FR",33],["GB",44],["DE",49],["IT",39],["ES",34],["NL",31],["BE",32],["CH",41],["US",1],["CA",1],["IN",91],["PK",92]];
var f=document.getElementById("contactForm");if(!f)return;
var sel=document.getElementById("country");
function nm(iso,l){try{return new Intl.DisplayNames([l],{type:"region"}).of(iso)}catch(e){return iso}}
function build(){var cur=sel.value||"SA";var l=document.documentElement.lang||"en";sel.innerHTML="";C.forEach(function(c){var o=document.createElement("option");o.value=c[0];o.textContent=nm(c[0],l)+" (+"+c[1]+")";sel.appendChild(o)});sel.value=cur}
build();
document.querySelectorAll("#lang,#langMobile").forEach(function(el){el.addEventListener("change",function(){setTimeout(build,0)})});
var st=document.getElementById("formStatus");
f.addEventListener("submit",function(e){
 e.preventDefault();
 var m=M[document.documentElement.lang]||M.en,d=new FormData(f);
 if(d.get("botcheck"))return;
 var iso=d.get("country"),dial="+"+C.filter(function(x){return x[0]===iso})[0][1],num=String(d.get("phone")).replace(/\s+/g,"").replace(/^0+/,""),phone=dial+num,country=nm(iso,"en");
 var subject="AKHIvex website enquiry — "+d.get("enquiry");
 if(KEY.indexOf("PASTE")===0){
  var body="Name: "+d.get("name")+"\nEmail: "+d.get("email")+"\nPhone: "+phone+" ("+country+")"+"\nOrganization: "+d.get("organization")+"\nEnquiry: "+d.get("enquiry")+"\n\nMessage:\n"+d.get("message");
  window.location.href="mailto:info@akhivex.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);return;
 }
 var btn=f.querySelector("button[type=submit]");btn.disabled=true;st.textContent=m.sending;
 fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
  body:JSON.stringify({access_key:KEY,subject:subject,from_name:"AKHIvex website",name:d.get("name"),email:d.get("email"),phone:phone,country:country,organization:d.get("organization"),enquiry:d.get("enquiry"),message:d.get("message")})})
 .then(function(r){return r.json()})
 .then(function(j){if(j&&j.success){f.reset();st.textContent=m.ok}else{throw 0}})
 .catch(function(){st.textContent=m.err})
 .then(function(){btn.disabled=false});
});
})();
