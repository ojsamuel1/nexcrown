document.addEventListener("DOMContentLoaded",()=>{
  const toggle=document.querySelector(".menu-toggle");
  const nav=document.querySelector(".desktop-nav");
  if(toggle&&nav) toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close menu":"Open menu");toggle.textContent=open?"×":"☰";});
  const form=document.getElementById("demo-form");
  if(form) form.addEventListener("submit",e=>{e.preventDefault();const msg=document.getElementById("form-message");if(msg)msg.textContent="This is a design preview. Secure sign-in will be enabled when Supabase is connected. No account has been created.";});
});
