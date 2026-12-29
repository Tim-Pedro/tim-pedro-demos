const bot = ''; // Username без @. Бот обробляє /start book_<service>_<master>.
const team = [['Максим Коваль','Класика й гоління'],['Лев Савчук','Кучеряве волосся та довгі стрижки'],['Ігор Мельник','Фейди та моделювання бороди']];
const works = ['Текстурований кроп','Помпадур і борода','Кучерявий тейпер','Сучасний малет'];
const services = [['cut','Чоловіча стрижка',650],['beard','Моделювання бороди',450],['combo','Стрижка й борода',950],['shave','Класичне гоління',500]];
const $ = selector => document.querySelector(selector);
const menu = $('.menu'), nav = $('nav'), modal = $('dialog'), master = $('#master');
function toggle(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick = () => toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
function show(content){
  $('#detail').innerHTML=content;
  modal.showModal();
}
team.forEach(([name,specialty],i)=>{
  master.add(new Option(name,'b'+(i+1)));
  const card=document.createElement('button');
  card.setAttribute('aria-label','Записатися до майстра — '+name);
  card.innerHTML='<img loading="lazy" alt="" src="assets/'+i+'.webp"><strong>'+name+'</strong><small>'+specialty+'</small>';
  card.onclick=()=>{master.value='b'+(i+1);location.hash='booking'};
  $('.team').append(card);
});
works.forEach((title,i)=>{
  const btn=document.createElement('button');
  btn.innerHTML='<img loading="lazy" src="assets/'+(i+3)+'.webp" alt="'+title+'">';
  btn.onclick=()=>show(btn.innerHTML+'<p>'+title+'</p>');
  $('.gallery').append(btn);
});
services.forEach(([id,name,price],i)=>{
  const link=document.createElement('a');
  link.href='#booking';
  link.innerHTML='<span>'+name+'</span><b>'+price+' ₴</b><svg><use href="#arrow"/></svg>';
  link.onclick=()=>{row.querySelector('input').checked=true};
  $('.prices').append(link);
  const row=document.createElement('label');
  row.innerHTML='<input type="radio" name="service" value="'+id+'" '+(i?'':'checked')+'>'+name+'<b>'+price+' ₴</b>';
  $('fieldset').append(row);
});
document.querySelectorAll('.gallery button').forEach((btn,i)=>{
  const caption=document.createElement('span');
  caption.textContent=works[i];
  btn.append(caption);
  btn.onclick=()=>show(btn.innerHTML);
});
if(bot)$('#note').textContent='Підтвердьте запис у чаті з ботом';
$('form').onsubmit=e=>{
  e.preventDefault();
  const [id,name,price]=services.find(row=>row[0]===$('input:checked').value);
  if(bot)location.href='https://t.me/'+bot+'?start=book_'+id+'_'+master.value;
  else show('<h3>Ваш вибір</h3><p>'+name+' · '+price+' ₴<br>'+master.selectedOptions[0].textContent+'</p><small>Це демоверсія. Telegram-бот ще не підключений, тому запис не створено.</small>');
};

const slides = [...document.querySelectorAll('.slides img')];
const indicators = document.querySelectorAll('.progress i');
const pause = $('.pause');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let current=0, stopped=motion.matches, timer;
function renderSlide(){
  slides.forEach((image,i)=>{
    image.classList.toggle('active',i===current);
    image.setAttribute('aria-hidden',String(i!==current));
    indicators[i].classList.toggle('on',i===current);
  });
}
function schedule(){
  clearInterval(timer);
  pause.classList.toggle('stopped',stopped);
  pause.setAttribute('aria-label',stopped?'Запустити карусель':'Призупинити карусель');
  if(!stopped&&!document.hidden)timer=setInterval(()=>{
    current=(current+1)%slides.length;
    renderSlide();
  },4500);
}
pause.onclick=()=>{stopped=!stopped;schedule()};
motion.onchange=()=>{stopped=motion.matches;schedule()};
document.addEventListener('visibilitychange',schedule);
renderSlide();
schedule();
