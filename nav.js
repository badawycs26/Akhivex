(function(){var b=document.getElementById("cBtn"),m=document.getElementById("cMenu");if(!b||!m)return;var w=b.parentNode,items=m.querySelectorAll("a");
function open(){m.hidden=false;b.setAttribute("aria-expanded","true")}
function close(f){m.hidden=true;b.setAttribute("aria-expanded","false");if(f)b.focus()}
function go(i){var n=items.length;items[(i+n)%n].focus()}
b.addEventListener("click",function(){if(m.hidden)open();else close()});
document.addEventListener("click",function(e){if(!m.hidden&&!w.contains(e.target))close()});
w.addEventListener("focusout",function(e){if(!m.hidden&&e.relatedTarget&&!w.contains(e.relatedTarget))close()});
b.addEventListener("keydown",function(e){if(e.key==="ArrowDown"){e.preventDefault();if(m.hidden)open();go(0)}});
m.addEventListener("keydown",function(e){var i=Array.prototype.indexOf.call(items,document.activeElement);if(e.key==="ArrowDown"){e.preventDefault();go(i+1)}else if(e.key==="ArrowUp"){e.preventDefault();go(i-1)}else if(e.key==="Home"){e.preventDefault();go(0)}else if(e.key==="End"){e.preventDefault();go(items.length-1)}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!m.hidden)close(true)});
items.forEach(function(a){a.addEventListener("click",function(){close()})});
var l=document.getElementById("lang");if(l)l.addEventListener("change",function(){close()});})();
