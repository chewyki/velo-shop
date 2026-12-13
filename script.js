// Учебный каталог: все модели и характеристики условные.
const bikes = [
  {id:1,name:'VELO Trail 29',category:'mountain',type:'Горный',price:45990,image:'trail.svg',description:'Для лесных троп, грунта и активных выходных.',frame:'Алюминий',size:'M / L / XL',wheel:'29″',speed:21,brakes:'Дисковые механические',fork:'Амортизационная, 100 мм',weight:'14,5 кг'},
  {id:2,name:'VELO Urban 7',category:'city',type:'Городской',price:32990,image:'urban.svg',description:'Комфортная посадка для ежедневных поездок.',frame:'Алюминий',size:'S / M / L',wheel:'28″',speed:7,brakes:'Ободные',fork:'Жёсткая',weight:'13,2 кг'},
  {id:3,name:'VELO Sprint',category:'road',type:'Шоссейный',price:68990,image:'sprint.svg',description:'Лёгкая модель для скорости на асфальте.',frame:'Алюминий',size:'S / M / L',wheel:'28″',speed:16,brakes:'Дисковые механические',fork:'Карбоновая',weight:'10,1 кг'},
  {id:4,name:'VELO Ridge 27',category:'mountain',type:'Горный',price:38990,image:'ridge.svg',description:'Универсальный вариант для первых велопоходов.',frame:'Алюминий',size:'S / M / L',wheel:'27,5″',speed:18,brakes:'Дисковые механические',fork:'Амортизационная, 80 мм',weight:'14,8 кг'},
  {id:5,name:'VELO Cross',category:'gravel',type:'Гравийный',price:57990,image:'cross.svg',description:'Один велосипед для асфальта и грунтовых дорог.',frame:'Алюминий',size:'M / L / XL',wheel:'28″',speed:18,brakes:'Дисковые механические',fork:'Жёсткая',weight:'11,9 кг'},
  {id:6,name:'VELO City One',category:'city',type:'Городской',price:27990,image:'city.svg',description:'Простой и удобный спутник для прогулок.',frame:'Сталь',size:'S / M',wheel:'26″',speed:6,brakes:'Ободные',fork:'Жёсткая',weight:'15,1 кг'},
  {"id":7,"name":"VELO Storm 29","category":"mountain","type":"Горный","price":54990,"image":"velo-storm-29.svg","description":"Для холмов, лесных маршрутов и длинных поездок.","frame":"Алюминий","size":"M / L / XL","wheel":"29″","speed":12,"brakes":"Дисковые гидравлические","fork":"Амортизационная, 120 мм","weight":"13,8 кг"},
  {"id":8,"name":"VELO Avenue","category":"city","type":"Городской","price":36990,"image":"velo-avenue.svg","description":"Удобная модель для поездок на работу и в парк.","frame":"Алюминий","size":"S / M / L","wheel":"28″","speed":8,"brakes":"Ободные","fork":"Жёсткая","weight":"12,9 кг"},
  {"id":9,"name":"VELO Aero","category":"road","type":"Шоссейный","price":109990,"image":"velo-aero.svg","description":"Спортивная посадка и лёгкая рама для тренировок.","frame":"Карбон","size":"S / M / L","wheel":"28″","speed":22,"brakes":"Дисковые гидравлические","fork":"Карбоновая","weight":"8,4 кг"},
  {"id":10,"name":"VELO Compass","category":"gravel","type":"Гравийный","price":72990,"image":"velo-compass.svg","description":"Подходит для поездок по просёлочным дорогам и трассам.","frame":"Алюминий","size":"S / M / L","wheel":"28″","speed":20,"brakes":"Дисковые механические","fork":"Карбоновая","weight":"10,8 кг"},
  {"id":11,"name":"VELO Summit","category":"mountain","type":"Горный","price":84990,"image":"velo-summit.svg","description":"Для сложных троп и затяжных подъёмов.","frame":"Алюминий","size":"M / L / XL","wheel":"29″","speed":12,"brakes":"Дисковые гидравлические","fork":"Воздушная, 120 мм","weight":"13,1 кг"},
  {"id":12,"name":"VELO Daily","category":"city","type":"Городской","price":24990,"image":"velo-daily.svg","description":"Неприхотливый велосипед для повседневных дел.","frame":"Сталь","size":"S / M / L","wheel":"26″","speed":7,"brakes":"Ободные","fork":"Жёсткая","weight":"15,4 кг"},
  {"id":13,"name":"VELO Pace","category":"road","type":"Шоссейный","price":55990,"image":"velo-pace.svg","description":"Начальная шоссейная модель для ровного асфальта.","frame":"Алюминий","size":"S / M / L","wheel":"28″","speed":16,"brakes":"Ободные","fork":"Алюминиевая","weight":"10,6 кг"},
  {"id":14,"name":"VELO Voyager","category":"gravel","type":"Гравийный","price":89990,"image":"velo-voyager.svg","description":"Для велопутешествий и смешанного покрытия.","frame":"Алюминий","size":"M / L / XL","wheel":"28″","speed":22,"brakes":"Дисковые гидравлические","fork":"Карбоновая","weight":"10,5 кг"},
  {"id":15,"name":"VELO Peak 27","category":"mountain","type":"Горный","price":34990,"image":"velo-peak-27.svg","description":"Для начинающих любителей грунтовых маршрутов.","frame":"Алюминий","size":"S / M / L","wheel":"27,5″","speed":21,"brakes":"Дисковые механические","fork":"Амортизационная, 80 мм","weight":"15,0 кг"},
  {"id":16,"name":"VELO Comfort","category":"city","type":"Городской","price":41990,"image":"velo-comfort.svg","description":"Прямая посадка для спокойной езды по городу.","frame":"Алюминий","size":"S / M / L","wheel":"28″","speed":7,"brakes":"Дисковые механические","fork":"Жёсткая","weight":"14,2 кг"},
  {"id":17,"name":"VELO Race Pro","category":"road","type":"Шоссейный","price":149990,"image":"velo-race-pro.svg","description":"Лёгкая модель для скоростных спортивных поездок.","frame":"Карбон","size":"S / M / L / XL","wheel":"28″","speed":24,"brakes":"Дисковые гидравлические","fork":"Карбоновая","weight":"7,9 кг"},
  {"id":18,"name":"VELO Escape","category":"gravel","type":"Гравийный","price":48990,"image":"velo-escape.svg","description":"Универсальная модель для первых поездок за город.","frame":"Алюминий","size":"S / M / L","wheel":"28″","speed":16,"brakes":"Дисковые механические","fork":"Жёсткая","weight":"12,3 кг"},
  {"id":19,"name":"VELO Rock 29","category":"mountain","type":"Горный","price":61990,"image":"velo-rock-29.svg","description":"Уверенная езда на неровных лесных дорогах.","frame":"Алюминий","size":"M / L / XL","wheel":"29″","speed":12,"brakes":"Дисковые гидравлические","fork":"Амортизационная, 100 мм","weight":"14,0 кг"},
  {"id":20,"name":"VELO Metro","category":"city","type":"Городской","price":45990,"image":"velo-metro.svg","description":"Городской велосипед с низкой рамой и удобной посадкой.","frame":"Алюминий","size":"S / M / L","wheel":"28″","speed":8,"brakes":"Дисковые механические","fork":"Жёсткая","weight":"13,8 кг"}
];
const products = document.querySelector('#products');
const comparePanel = document.querySelector('#compare-panel');
const notice = document.querySelector('#compare-notice');
const dialog = document.querySelector('#product-dialog');
const modelSelect = document.querySelector('#model');
let category = 'all';
let sort = 'default';
let heroPosition = 0;
let selected = [];
const activeTabs = {};
const money = value => value.toLocaleString('ru-RU') + ' ₽';
const spec = (label,value) => `<div class="spec-line"><span>${label}</span><strong>${value}</strong></div>`;
const groups = [
  {label:'Рама',items:[['Материал','frame'],['Размеры','size'],['Вес','weight']]},
  {label:'Ходовая',items:[['Колёса','wheel'],['Скорости','speed'],['Вилка','fork']]},
  {label:'Тормоза',items:[['Тип тормозов','brakes'],['Назначение','type']]}
];
function renderProducts() {
  let visible = bikes.filter(bike => category === 'all' || bike.category === category);
  if (sort === 'asc') visible.sort((a,b) => a.price-b.price);
  if (sort === 'desc') visible.sort((a,b) => b.price-a.price);
  products.innerHTML = visible.map(bike => {
    const current = activeTabs[bike.id] || 0;
    return `<article class="product-card" data-id="${bike.id}">
      <div class="product-art"><img src="assets/${bike.image}" alt="${bike.name}" loading="lazy"><span class="product-tag">${bike.type}</span></div>
      <div class="product-body"><div class="product-top"><h3>${bike.name}</h3><span class="product-price">${money(bike.price)}</span></div><p class="product-description">${bike.description}</p>
      <div class="tabs" role="tablist" aria-label="Характеристики ${bike.name}">${groups.map((group,i) => `<button type="button" class="tab ${i===current?'active':''}" role="tab" id="tab-${bike.id}-${i}" aria-controls="panel-${bike.id}-${i}" aria-selected="${i===current}" tabindex="${i===current?0:-1}" data-tab="${i}">${group.label}</button>`).join('')}</div>
      ${groups.map((group,i) => `<div class="tab-panel" role="tabpanel" id="panel-${bike.id}-${i}" aria-labelledby="tab-${bike.id}-${i}" ${i===current?'':'hidden'}>${group.items.map(([label,key])=>spec(label,bike[key])).join('')}</div>`).join('')}
      <div class="card-actions"><button class="details-button" data-details="${bike.id}">Подробнее</button><button class="compare-button ${selected.includes(bike.id)?'selected':''}" data-compare="${bike.id}" aria-pressed="${selected.includes(bike.id)}">${selected.includes(bike.id)?'✓ В сравнении':'+ Сравнить'}</button></div></div></article>`;
  }).join('');
  document.querySelector('#result-count').textContent = `Показано моделей: ${visible.length} из ${bikes.length}`;
}
function changeTab(card,index) {
  activeTabs[card.dataset.id] = index;
  card.querySelectorAll('.tab').forEach((tab,i) => {tab.classList.toggle('active',i===index);tab.setAttribute('aria-selected',i===index);tab.tabIndex=i===index?0:-1;});
  card.querySelectorAll('.tab-panel').forEach((panel,i) => panel.hidden=i!==index);
}
function renderCompare() {
  document.querySelector('#nav-count').textContent = selected.length;
  if (!selected.length) {comparePanel.innerHTML = '<div class="empty"><strong>Пока ничего не выбрано</strong>Добавь велосипеды с помощью кнопки «Сравнить» в <a href="#catalog">каталоге</a>.</div>';return;}
  const list = selected.map(id=>bikes.find(b=>b.id===id));
  const rows = [['Цена','price'],['Тип','type'],['Материал рамы','frame'],['Размеры','size'],['Колёса','wheel'],['Количество скоростей','speed'],['Тормоза','brakes'],['Вилка','fork'],['Вес','weight']];
  comparePanel.innerHTML = `<div class="compare-scroll"><table class="compare-table"><thead><tr><th scope="col">Характеристика</th>${list.map(b=>`<th scope="col"><img src="assets/${b.image}" alt=""><div>${b.name}</div><button class="remove" data-remove="${b.id}">Убрать ×</button></th>`).join('')}</tr></thead><tbody>${rows.map(([label,key])=>`<tr><th scope="row">${label}</th>${list.map(b=>`<td>${key==='price'?money(b[key]):b[key]}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function toggleCompare(id) {
  if (selected.includes(id)) selected = selected.filter(item=>item!==id);
  else if (selected.length<3) selected.push(id);
  else {notice.textContent='Можно сравнить не больше трёх моделей.';return;}
  notice.textContent=selected.length===1?'Добавь ещё одну модель для сравнения.':selected.length?`Выбрано моделей: ${selected.length} из 3.`:'';
  renderCompare();
  products.querySelectorAll('[data-compare]').forEach(button=>{const added=selected.includes(Number(button.dataset.compare));button.classList.toggle('selected',added);button.setAttribute('aria-pressed',added);button.textContent=added?'✓ В сравнении':'+ Сравнить';});
}
function showDetails(id) {
  const bike=bikes.find(b=>b.id===id);
  document.querySelector('#dialog-content').innerHTML=`<img class="dialog-image" src="assets/${bike.image}" alt="${bike.name}"><p class="eyebrow">${bike.type} велосипед</p><h2 id="dialog-title">${bike.name}</h2><p>${bike.description}</p><strong>${money(bike.price)}</strong><div>${groups.flatMap(g=>g.items).map(([label,key])=>spec(label,bike[key])).join('')}</div><button class="button primary" id="choose-model">Выбрать эту модель ↗</button>`;
  dialog.showModal();
  document.querySelector('#choose-model').addEventListener('click',()=>{modelSelect.value=String(id);dialog.close();document.querySelector('#contacts').scrollIntoView();document.querySelector('#name').focus({preventScroll:true});});
}
// События подключаются через addEventListener, включая динамические карточки.
document.querySelector('#filters').addEventListener('click',event=>{
  const button=event.target.closest('[data-category]');if(!button)return;
  category=button.dataset.category;
  document.querySelectorAll('.filter').forEach(item=>{item.classList.toggle('active',item===button);item.setAttribute('aria-pressed',item===button);});renderProducts();
});
document.querySelector('#sort').addEventListener('click', event => {
  const button = event.target.closest('[data-sort]');
  if (!button) return;
  sort = button.dataset.sort;
  document.querySelectorAll('[data-sort]').forEach(item => {
    item.classList.toggle('active', item === button);
    item.setAttribute('aria-pressed', item === button);
  });
  renderProducts();
});
function renderHero() {
  const bike = bikes[heroPosition];
  document.querySelector('#hero-bike').src = 'assets/' + bike.image;
  document.querySelector('#hero-bike').alt = bike.name;
  document.querySelector('#hero-name').textContent = bike.name;
  document.querySelector('#hero-price').textContent = money(bike.price);
  document.querySelector('#hero-index').textContent = String(heroPosition + 1).padStart(2, '0') + ' / ' + bikes.length;
}
document.querySelector('#hero-prev').addEventListener('click', () => {
  heroPosition = (heroPosition - 1 + bikes.length) % bikes.length;
  renderHero();
});
document.querySelector('#hero-next').addEventListener('click', () => {
  heroPosition = (heroPosition + 1) % bikes.length;
  renderHero();
});
document.querySelector('#hero-details').addEventListener('click', () => showDetails(bikes[heroPosition].id));
products.addEventListener('click',event=>{
  const tab=event.target.closest('[data-tab]');const compare=event.target.closest('[data-compare]');const details=event.target.closest('[data-details]');
  if(tab)changeTab(tab.closest('.product-card'),Number(tab.dataset.tab));
  if(compare)toggleCompare(Number(compare.dataset.compare));
  if(details)showDetails(Number(details.dataset.details));
});
products.addEventListener('keydown',event=>{const tab=event.target.closest('[data-tab]');if(!tab||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const card=tab.closest('.product-card');const index=Number(tab.dataset.tab);const next=event.key==='Home'?0:event.key==='End'?groups.length-1:(index+(event.key==='ArrowRight'?1:-1)+groups.length)%groups.length;changeTab(card,next);card.querySelector(`[data-tab="${next}"]`).focus();});
comparePanel.addEventListener('click',event=>{const button=event.target.closest('[data-remove]');if(button)toggleCompare(Number(button.dataset.remove));});
document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
const theme=document.querySelector('#theme-toggle');
function setTheme(dark){document.body.classList.toggle('dark',dark);theme.setAttribute('aria-pressed',dark);theme.setAttribute('aria-label',dark?'Включить светлую тему':'Включить тёмную тему');theme.textContent=dark?'☀':'◐';}
try{setTheme(localStorage.getItem('velo-theme')==='dark');}catch(error){setTheme(false);}
theme.addEventListener('click',()=>{const dark=!document.body.classList.contains('dark');setTheme(dark);try{localStorage.setItem('velo-theme',dark?'dark':'light');}catch(error){/* Тема работает и без хранилища. */}});
const menu=document.querySelector('#menu-toggle');const nav=document.querySelector('#navigation');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');});
nav.addEventListener('click',event=>{if(event.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded',false);menu.setAttribute('aria-label','Открыть меню');}});
bikes.forEach(bike=>{const option=document.createElement('option');option.value=bike.id;option.textContent=bike.name;modelSelect.append(option);});
const form=document.querySelector('#contact-form');
function fieldError(id,message){document.querySelector('#'+id+'-error').textContent=message;const field=document.querySelector('#'+id);field.setAttribute('aria-invalid',Boolean(message));field.setAttribute('aria-describedby',id+'-error');}
form.addEventListener('submit',async event=>{
  event.preventDefault();const name=document.querySelector('#name').value.trim();const phone=document.querySelector('#phone').value.trim();const digits=phone.replace(/\D/g,'');
  const nameError=name.length<2?'Введите имя (не менее двух символов).':'';
  const phoneError=!/^[+\d\s()-]+$/.test(phone)||!(digits.length===10||(digits.length===11&&/^[78]/.test(digits)))?'Введите корректный российский номер телефона.':'';
  fieldError('name',nameError);fieldError('phone',phoneError);const status=document.querySelector('#form-status');status.textContent='';
  if(nameError||phoneError){document.querySelector(nameError?'#name':'#phone').focus();return;}
  if (location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
    status.textContent = `Спасибо, ${name}! Заявка заполнена.`;
    form.reset();
    return;
  }
  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  status.textContent = 'Отправляем заявку…';
  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
      body: new URLSearchParams(new FormData(form)).toString()
    });
    if (!response.ok) throw new Error('Ошибка отправки');
    status.textContent = `Спасибо, ${name}! Ваша заявка отправлена на рассмотрение.`;
    form.reset();
  } catch (error) {
    status.textContent = 'Не удалось отправить заявку. Попробуйте ещё раз или свяжитесь с нами по телефону.';
  } finally {
    submit.disabled = false;
  }
});
renderProducts();renderCompare();renderHero();
