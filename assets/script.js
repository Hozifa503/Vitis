
const menuButton=document.querySelector('.menu-btn');
const nav=document.querySelector('.navlinks');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰';});}
const current=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.navlinks a').forEach(a=>{if(a.getAttribute('href')===current)a.classList.add('active');});
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
const calcForm=document.querySelector('#moisture-form');
if(calcForm){calcForm.addEventListener('submit',e=>{e.preventDefault();const start=Number(document.querySelector('#initial-weight').value);const end=Number(document.querySelector('#final-weight').value);const output=document.querySelector('#moisture-result');if(start<=0||end<0||end>start){output.textContent='Enter valid weights: final weight must be between zero and the initial weight.';return;}const loss=((start-end)/start)*100;output.innerHTML=`<strong>${loss.toFixed(2)}%</strong><p>Calculated moisture / weight loss for the entered sample. This is a calculation only, not a project result.</p>`;});}
