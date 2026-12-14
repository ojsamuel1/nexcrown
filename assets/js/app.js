document.addEventListener("DOMContentLoaded",()=>{
  const toggle=document.querySelector(".menu-toggle");
  const nav=document.querySelector(".desktop-nav");
  if(toggle&&nav) toggle.addEventListener("click",()=>nav.classList.toggle("open"));
  const form=document.getElementById("demo-form");
  if(form) form.addEventListener("submit",e=>{e.preventDefault();const msg=document.getElementById("form-message");if(msg)msg.textContent="This is a visual prototype. Secure sign-in will be enabled when Supabase is connected.";});
});
