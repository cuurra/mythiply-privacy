'use strict';
const copy=document.getElementById('copy'),feedback=document.getElementById('feedback');
if(navigator.clipboard && navigator.clipboard.writeText){
 copy.hidden=false;
 copy.onclick=async()=>{
  try{
   await navigator.clipboard.writeText(copy.previousElementSibling.textContent);
   feedback.textContent=feedback.dataset.done;
  }catch{feedback.textContent=feedback.dataset.fail}
 };
}
function languageLinks(){
 for(const link of document.querySelectorAll('.languages a')){
  link.hash=location.hash;
 }
}
languageLinks();
window.addEventListener('hashchange',languageLinks);
const parts=[...document.querySelectorAll('article section')];
function highlight(){
 const active=parts.filter(s=>s.getBoundingClientRect().top<=Math.min(180,innerHeight/3)).pop()||parts[0];
 const last=window.scrollY+innerHeight>=document.documentElement.scrollHeight-3;
 for(const link of document.querySelectorAll('aside a')){
  if(link.hash==='#'+(last?parts[parts.length-1]:active).id)link.setAttribute('aria-current','location');
  else link.removeAttribute('aria-current');
 }
}
highlight();
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('resize',highlight);
