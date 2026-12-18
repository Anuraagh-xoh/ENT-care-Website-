const header=document.getElementById("header");
const menu=document.querySelector(".menu-toggle");
const nav=document.getElementById("navLinks");
const backTop=document.getElementById("backTop");
const toast=document.getElementById("toast");

window.addEventListener("scroll",()=>{
  header.classList.toggle("scrolled",window.scrollY>30);
  backTop.classList.toggle("show",window.scrollY>700);
},{passive:true});

function closeMenu(){
  nav.classList.remove("active");
  menu.setAttribute("aria-expanded","false");
  document.body.classList.remove("menu-open");
}

menu.addEventListener("click",()=>{
  const active=!nav.classList.contains("active");
  nav.classList.toggle("active",active);
  menu.setAttribute("aria-expanded",String(active));
  document.body.classList.toggle("menu-open",active);
});

document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
document.addEventListener("click",e=>{
  if(window.innerWidth<=800 && nav.classList.contains("active") && !nav.contains(e.target) && !menu.contains(e.target)) closeMenu();
});
window.addEventListener("resize",()=>{if(window.innerWidth>800)closeMenu()});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

document.querySelectorAll(".faq-item button").forEach(button=>{
  button.addEventListener("click",()=>{
    const item=button.parentElement;
    const wasOpen=item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach(i=>{i.classList.remove("open");i.querySelector("button").setAttribute("aria-expanded","false")});
    if(!wasOpen){item.classList.add("open");button.setAttribute("aria-expanded","true")}
  });
});

document.getElementById("appointmentForm").addEventListener("submit",e=>{
  e.preventDefault();
  const form=e.currentTarget;
  if(!form.checkValidity()){form.reportValidity();return}
  toast.classList.add("show");
  form.reset();
  setTimeout(()=>toast.classList.remove("show"),5500);
});

backTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

const sections=[...document.querySelectorAll("main section[id]")];
const navAnchors=[...document.querySelectorAll(".nav-links a")].filter(a=>a.getAttribute("href").startsWith("#"));
const sectionObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      navAnchors.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id));
    }
  });
},{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(s=>sectionObserver.observe(s));

document.querySelectorAll('input[type="date"]').forEach(input=>{
  input.min=new Date().toISOString().split("T")[0];
});
