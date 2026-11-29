const root=document.documentElement;
const themeToggle=document.getElementById('themeToggle');
const themeIcon=document.querySelector('.theme-icon');
const savedTheme=localStorage.getItem('gsp-theme');
if(savedTheme){root.dataset.theme=savedTheme;}else if(window.matchMedia('(prefers-color-scheme: dark)').matches){root.dataset.theme='dark';}
function updateThemeButton(){themeIcon.textContent=root.dataset.theme==='dark'?'☀':'☾';themeToggle.setAttribute('aria-label',root.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode');}
updateThemeButton();
themeToggle.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('gsp-theme',root.dataset.theme);updateThemeButton();});

const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));

document.getElementById('year').textContent=new Date().getFullYear();
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{const select=document.getElementById('service');select.value=link.dataset.service;}));

const form=document.getElementById('contactForm');
const feedback=document.getElementById('formFeedback');
const whatsappNumber='919992265464';
const businessEmail='naveenrohilla2016@gmail.com';
function getEnquiry(){
  if(!form.reportValidity()) return null;
  const data=new FormData(form);
  return `Website enquiry — GoogleServiceProvider.in\n\nName: ${data.get('name')}\nPhone: ${data.get('phone')}\nEmail: ${data.get('email')||'Not provided'}\nService: ${data.get('service')||'Not selected'}\n\nMessage:\n${data.get('message')}`;
}
document.getElementById('sendWhatsapp').addEventListener('click',()=>{const message=getEnquiry();if(!message)return;window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');feedback.textContent='WhatsApp is opening with your enquiry ready to send.';});
document.getElementById('sendEmail').addEventListener('click',()=>{const message=getEnquiry();if(!message)return;const subject='Website enquiry - GoogleServiceProvider.in';window.location.href=`mailto:${businessEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;feedback.textContent='Your email app is opening with the enquiry details.';});
