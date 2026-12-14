document.addEventListener("DOMContentLoaded",()=>{
  const toggle=document.querySelector(".menu-toggle");
  const nav=document.querySelector(".desktop-nav");
  if(toggle&&nav){toggle.setAttribute("aria-expanded","false");toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close menu":"Open menu");toggle.textContent=open?"×":"☰";});}
  const current=(location.pathname.split("/").pop()||"index.html").toLowerCase();
  document.querySelectorAll(".desktop-nav a").forEach(a=>{if((a.getAttribute("href")||"").toLowerCase()===current){a.classList.add("active");a.setAttribute("aria-current","page");}});
  document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
  const form=document.getElementById("demo-form");
  if(form)form.addEventListener("submit",e=>{e.preventDefault();const msg=document.getElementById("form-message");if(msg)msg.textContent="This is a visual prototype. Secure sign-in is not connected yet; no account was created and no information was sent.";});
});
