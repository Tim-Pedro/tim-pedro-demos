const $ = s => document.querySelector(s);
const team = [
  ['Максим Коваль','Класичні стрижки та гоління'],
  ['Лев Савчук','Кучері та довге волосся'],
  ['Ігор Мельник','Фейди й моделювання бороди']
];
const services = [
  ['Чоловіча стрижка',650,60],['Моделювання бороди',450,30],
  ['Стрижка й борода',950,90],['Класичне гоління',500,45],
  ['Стрижка машинкою',400,30],['Укладка волосся',300,30]
];
const works = ['Текстурований кроп','Помпадур і борода','Кучерявий тейпер','Сучасний малет'];
const menu = $('.menu'), nav = $('nav'), modal = $('dialog');
function toggle(open) {
  menu.setAttribute('aria-expanded',open);
  nav.classList.toggle('open',open);
}
menu.onclick = () => toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape') toggle(false)});
$('.foot').append($('.brand').cloneNode(true),$('.info .wrap').cloneNode(true));
function show(html) {
  $('#detail').innerHTML=html;
  modal.showModal();
}
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal) modal.close()};
team.forEach(([name,specialty],i)=>{
  $('#master').add(new Option(name));
  const a=document.createElement('a');
  a.href='#booking';
  a.innerHTML=`<img loading="lazy" src="assets/${i}.webp" alt=""><b>${name}</b><span>${specialty}</span><strong>Записатися ↗</strong>`;
  a.onclick=()=>$('#master').selectedIndex=i+1;
  $('.team').append(a);
});
services.forEach(([name,price,duration],i)=>{
  $('#service').add(new Option(name+' · '+price+' грн'));
  const a=document.createElement('a');
  a.href='#booking';
  a.innerHTML=`<b>${name}</b><span>${duration} хв</span><strong>${price} грн ↗</strong>`;
  a.onclick=()=>$('#service').selectedIndex=i;
  $('.prices').append(a);
});
works.forEach((name,i)=>{
  const button=document.createElement('button');
  const photo=`<img src="assets/${i+3}.webp" alt="${name}">`;
  button.innerHTML=photo+'<span aria-hidden="true">＋</span>';
  button.onclick=()=>show(photo+'<p>'+name+'</p>');
  $('.gallery').append(button);
});
const date=new Date();
for(let i=0;i<14;i++){
  date.setDate(date.getDate()+1);
  $('#day').add(new Option(date.toLocaleDateString('uk-UA',{weekday:'short',day:'numeric',month:'long'})));
}
for(const time of ['10:00','11:30','13:00','15:00','16:30','18:00','19:30']) $('#time').add(new Option(time));
$('form').onsubmit=e=>{
  e.preventDefault();
  const [name,price,duration]=services[$('#service').selectedIndex];
  show(`<div class="summary"><h3>Твій вибір</h3><p>${name} · ${duration} хв<br>${$('#master').value}<br>${$('#day').value} о ${$('#time').value}</p><strong>${price} грн</strong><p>Це демоверсія. Запис не створено.</p><button class="btn">Змінити вибір</button></div>`);
  $('.summary button').onclick=()=>modal.close();
};
