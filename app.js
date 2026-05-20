const BASE_DATA = {
  tutors: [
    { id:'t1', type:'tutor', tag:'Репетитор', color:'blue', title:'Репетитор по микроэкономике', description:'Объясню сложные темы простым языком. Подготовка к экзаменам и контрольным.', meta:['Микроэкономика','НИУ ВШЭ / ФУ','Онлайн'], price:'900 ₽/час', rating:'4.9', reviews:'127 отзывов', author:'Андрей П.', role:'Репетитор' },
    { id:'t2', type:'tutor', tag:'Репетитор', color:'blue', title:'Подготовка по финансовому праву', description:'Разберём темы курса, билеты и практические кейсы под формат преподавателя.', meta:['Финансовое право','МГЮА / ФУ','Офлайн'], price:'950 ₽/час', rating:'4.8', reviews:'93 отзыва', author:'Мария К.', role:'Репетитор' },
    { id:'t3', type:'tutor', tag:'Репетитор', color:'blue', title:'Высшая математика без паники', description:'Индивидуальные занятия по матанализу, линейной алгебре и типовым задачам.', meta:['Высшая математика','Бауманка','Онлайн'], price:'1 200 ₽/час', rating:'4.9', reviews:'61 отзыв', author:'Игорь Л.', role:'Репетитор' },
    { id:'t4', type:'tutor', tag:'Репетитор', color:'blue', title:'Бухгалтерский учёт для зачёта', description:'Помощь с проводками, отчётностью и подготовкой к зачёту.', meta:['Бухучёт','ФУ','Онлайн / офлайн'], price:'1 050 ₽/час', rating:'4.7', reviews:'48 отзывов', author:'Елена С.', role:'Репетитор' }
  ],
  materials: [
    { id:'m1', type:'material', tag:'Материалы', color:'green', title:'Конспекты по финансовому праву', description:'Полные конспекты лекций всего курса в PDF. Актуально на 2025/2026 уч. год.', meta:['PDF','Финансовое право','Актуально'], price:'299 ₽', rating:'4.8', reviews:'89 отзывов', author:'Мария К.', role:'Студент 4 курса' },
    { id:'m2', type:'material', tag:'Материалы', color:'green', title:'Шпаргалки по макроэкономике', description:'Краткие карточки с формулами, графиками и объяснениями ключевых тем.', meta:['Шпаргалки','Макроэкономика','Сессия'], price:'199 ₽', rating:'4.7', reviews:'72 отзыва', author:'Олег Д.', role:'Студент' },
    { id:'m3', type:'material', tag:'Материалы', color:'green', title:'База кейсов по менеджменту', description:'Подборка решений и схем анализа для семинаров, зачётов и проектной работы.', meta:['Кейсы','Менеджмент','DOCX/PDF'], price:'349 ₽', rating:'4.9', reviews:'54 отзыва', author:'Виктория Н.', role:'Куратор материалов' }
  ],
  services: [
    { id:'s1', type:'service', tag:'Услуга', color:'violet', title:'Оформление презентации', description:'Сделаю презентацию любой сложности: для выступлений, защиты проектов и отчётов.', meta:['Презентации','PowerPoint / Canva','Срочно'], price:'от 800 ₽', rating:'4.9', reviews:'76 отзывов', author:'Дмитрий С.', role:'Исполнитель' },
    { id:'s2', type:'service', tag:'Услуга', color:'violet', title:'Монтаж видео для проекта', description:'Профессиональный монтаж видео для учебных проектов, рекламы, YouTube и др.', meta:['Видеомонтаж','Premiere Pro','Удалённо'], price:'от 1 500 ₽', rating:'4.9', reviews:'64 отзыва', author:'Екатерина Л.', role:'Исполнитель' },
    { id:'s3', type:'service', tag:'Услуга', color:'violet', title:'Дизайн баннера и постера', description:'Подготовлю макеты для студенческих мероприятий, кейс-чемпионатов и афиш.', meta:['Дизайн','Figma','24 часа'], price:'от 700 ₽', rating:'4.8', reviews:'39 отзывов', author:'Алина М.', role:'Исполнитель' }
  ],
  exams: [
    { id:'e1', type:'exam', tag:'Экзамены', color:'orange', title:'Разбор билетов по микроэкономике', description:'Структурированные объяснения, схемы ответов и типовые ошибки по каждому билету.', meta:['Билеты','Микроэкономика','Сессия'], price:'590 ₽', rating:'4.9', reviews:'42 отзыва', author:'Куратор hihi', role:'Подготовка' },
    { id:'e2', type:'exam', tag:'Экзамены', color:'orange', title:'Подготовка к зачёту по статистике', description:'Типовые задания с подробными решениями и короткими пояснениями.', meta:['Статистика','Практика','Тренажёр'], price:'490 ₽', rating:'4.8', reviews:'31 отзыв', author:'Куратор hihi', role:'Подготовка' },
    { id:'e3', type:'exam', tag:'Экзамены', color:'orange', title:'Финансы: чек-лист к экзамену', description:'Краткий план подготовки, важные темы и рекомендации по ответам.', meta:['Чек-лист','Финансы','PDF'], price:'390 ₽', rating:'4.7', reviews:'29 отзывов', author:'Куратор hihi', role:'Подготовка' }
  ],
  jobs: [
    { id:'j1', type:'job', tag:'Подработка', color:'red', title:'SMM-ассистент для студенческого клуба', description:'Нужно вести соцсети 2–3 раза в неделю, помогать с визуалом и текстами.', meta:['Гибкий график','Удалённо','Старт карьеры'], price:'12 000 ₽/мес', rating:'4.8', reviews:'18 отзывов', author:'Студклуб ФУ', role:'Подработка' },
    { id:'j2', type:'job', tag:'Подработка', color:'red', title:'Помощник на день открытых дверей', description:'Помощь в организации мероприятия, навигация гостей и коммуникация.', meta:['Офлайн','Разовая подработка','ФУ'], price:'3 500 ₽/смена', rating:'4.9', reviews:'16 отзывов', author:'Приёмная комиссия', role:'Подработка' },
    { id:'j3', type:'job', tag:'Подработка', color:'red', title:'Junior-дизайнер для студенческих проектов', description:'Создание простых визуалов, презентаций и карточек для проектной работы.', meta:['Дизайн','Портфолио','Удалённо'], price:'от 15 000 ₽/мес', rating:'4.7', reviews:'12 отзывов', author:'Проектная команда', role:'Подработка' }
  ],
  orders: [
    { id:'o1', type:'order', tag:'Заказ', color:'violet', title:'Нужна презентация по маркетингу', description:'Ищу исполнителя для оформления презентации на 12 слайдов до пятницы.', meta:['Дедлайн: 3 дня','Маркетинг','Презентации'], price:'2 000 ₽', rating:'4.9', reviews:'заказ открыт', author:'Анастасия В.', role:'Заказчик' },
    { id:'o2', type:'order', tag:'Заказ', color:'violet', title:'Помощь с Excel-моделью', description:'Нужно собрать финансовую модель по шаблону преподавателя.', meta:['Excel','Финансы','Срочно'], price:'3 200 ₽', rating:'4.8', reviews:'заказ открыт', author:'Кирилл Т.', role:'Заказчик' },
    { id:'o3', type:'order', tag:'Заказ', color:'violet', title:'Конспекты по корпоративным финансам', description:'Куплю или закажу актуальные конспекты и краткую выжимку по темам.', meta:['Материалы','Корп. финансы','PDF'], price:'700 ₽', rating:'4.8', reviews:'заказ открыт', author:'Лиза Г.', role:'Заказчик' }
  ]
};

const TEAM = [
  { initials:'НО', name:'Некрасова Олеся Максимовна', role:'Руководитель проекта', text:'Координация команды, постановка задач, контроль дедлайнов и стратегии развития платформы.' },
  { initials:'НУ', name:'Немкова Ульяна', role:'Маркетинг и продвижение', text:'Отвечает за продвижение платформы, коммуникации с аудиторией и маркетинговую стратегию.' },
  { initials:'СД', name:'Сонмез Демиркан', role:'Работа с пользователями и контентом', text:'Курирует контент, структуру объявлений, пользовательский опыт и поддержку аудитории.' },
  { initials:'РМ', name:'Романов Михаил Алексеевич', role:'Технический руководитель и дизайнер', text:'Разработка визуальной концепции, интерфейса и технической логики платформы.' },
  { initials:'ПА', name:'Плахов Александр Кириллович', role:'Продукт и аналитика', text:'Финансовая модель, анализ рынка, конкурентная среда и продуктовая логика сервиса.' }
];

const MUST_HAVE = [
  'Регистрация и верификация пользователей по почте вуза',
  'Личный профиль пользователя',
  'Размещение и поиск заказов',
  'Безопасная сделка и оплата',
  'Система рейтингов и отзывов',
  'База учебных материалов',
  'Раздел подготовки к экзаменам',
  'Коммуникация пользователей',
  'Стабильная и адаптивная работа web-платформы'
];

const STORE = { user:'hihi_v3_user', favs:'hihi_v3_favs', orders:'hihi_v3_orders', subs:'hihi_v3_subs' };

function load(key, fallback){ try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
function save(key, val){ localStorage.setItem(key, JSON.stringify(val)); }
function favorites(){ return load(STORE.favs, []); }
function parsePrice(v){ return Number(String(v).replace(/[^\d]/g, '')) || 0; }
function allData(){ return { ...BASE_DATA, orders:[...load(STORE.orders, []), ...BASE_DATA.orders] }; }

function updateHeader(){
  const user = load(STORE.user, null);
  document.querySelectorAll('[data-user-pill]').forEach(el => {
    if (user) { el.style.display = 'inline-flex'; el.textContent = `👋 ${user.name}`; }
    else el.style.display = 'none';
  });
  document.querySelectorAll('[data-login]').forEach(el => el.style.display = user ? 'none' : 'inline-flex');
  document.querySelectorAll('[data-register]').forEach(el => el.style.display = user ? 'none' : 'inline-flex');
  document.querySelectorAll('[data-logout]').forEach(el => el.style.display = user ? 'inline-flex' : 'none');
  document.querySelectorAll('[data-fav-count]').forEach(el => el.textContent = favorites().length);
}

function createCard(item){
  const map = { blue:'blue', green:'green', violet:'violet', orange:'orange', red:'red' };
  const fav = favorites().includes(item.id);
  const el = document.createElement('article');
  el.className = 'card offer-card';
  el.innerHTML = `
    <div class="card-top">
      <div class="badges"><span class="badge ${map[item.color] || 'blue'}">${item.tag}</span></div>
      <button class="icon-btn ${fav ? 'active' : ''}" data-fav="${item.id}" aria-label="Избранное">${fav ? '♥' : '♡'}</button>
    </div>
    <h3 class="card-title">${item.title}</h3>
    <p class="card-desc">${item.description}</p>
    <div class="meta">${item.meta.map(m => `<span>${m}</span>`).join('')}</div>
    <div class="rating"><span class="star">★</span> ${item.rating} (${item.reviews})</div>
    <div class="card-footer">
      <div class="author"><strong>${item.author}</strong>${item.role}</div>
      <div style="text-align:right">
        <div class="price">${item.price}</div>
        <div class="small">${item.type === 'order' ? 'Бюджет' : 'Стоимость'}</div>
      </div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px">
      <button class="btn btn-ghost" data-contact="${item.title}">${item.type === 'order' ? 'Откликнуться' : 'Подробнее'}</button>
    </div>
  `;
  return el;
}

function bindCardEvents(scope=document){
  scope.querySelectorAll('[data-fav]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.fav;
      const current = favorites();
      const next = current.includes(id) ? current.filter(x => x !== id) : [...current, id];
      save(STORE.favs, next);
      btn.classList.toggle('active', next.includes(id));
      btn.textContent = next.includes(id) ? '♥' : '♡';
      document.querySelectorAll('[data-fav-count]').forEach(el => el.textContent = next.length);
    };
  });
  scope.querySelectorAll('[data-contact]').forEach(btn => {
    btn.onclick = () => openModal('contact', { title: btn.dataset.contact });
  });
}

function renderFeatured(){
  const root = document.getElementById('featuredGrid');
  if (!root) return;
  root.innerHTML = '';
  [BASE_DATA.tutors[0], BASE_DATA.materials[0], BASE_DATA.services[0], BASE_DATA.jobs[0]].forEach(item => root.appendChild(createCard(item)));
  bindCardEvents(root);
}

function renderHeroSearch(){
  const form = document.getElementById('heroSearchForm');
  const input = document.getElementById('heroSearch');
  const result = document.getElementById('heroResults');
  if (!form || !input || !result) return;
  let active = 'all';
  document.querySelectorAll('.chip[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      active = btn.dataset.filter;
      document.querySelectorAll('.chip[data-filter]').forEach(c => c.classList.toggle('active', c === btn));
    });
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const q = input.value.trim().toLowerCase();
    const data = Object.values(allData()).flat();
    let items = data.filter(item => `${item.title} ${item.description} ${item.meta.join(' ')} ${item.author}`.toLowerCase().includes(q));
    if (active !== 'all') {
      if (active === 'secure') items = items.filter(i => ['tutor','service','order','job'].includes(i.type));
      else items = items.filter(i => i.type === active);
    }
    result.innerHTML = '';
    if (!items.length) { result.innerHTML = '<div class="empty">Ничего не найдено. Попробуйте изменить запрос.</div>'; return; }
    items.slice(0, 6).forEach(item => result.appendChild(createCard(item)));
    bindCardEvents(result);
    result.scrollIntoView({ behavior:'smooth', block:'start' });
  });
}

function renderListPage(type, rootId, searchId, sortId){
  const root = document.getElementById(rootId);
  if (!root) return;
  const search = document.getElementById(searchId);
  const sort = document.getElementById(sortId);

  const draw = () => {
    const q = (search?.value || '').trim().toLowerCase();
    const source = type === 'orders' ? allData().orders : BASE_DATA[type];
    let items = source.filter(item => `${item.title} ${item.description} ${item.meta.join(' ')} ${item.author}`.toLowerCase().includes(q));
    const s = sort?.value || 'default';
    if (s === 'rating') items.sort((a,b) => Number(b.rating) - Number(a.rating));
    if (s === 'priceAsc') items.sort((a,b) => parsePrice(a.price) - parsePrice(b.price));
    if (s === 'priceDesc') items.sort((a,b) => parsePrice(b.price) - parsePrice(a.price));
    root.innerHTML = '';
    if (!items.length) { root.innerHTML = '<div class="empty">Ничего не найдено. Попробуйте изменить фильтр или поиск.</div>'; return; }
    items.forEach(item => root.appendChild(createCard(item)));
    bindCardEvents(root);
  };
  search?.addEventListener('input', draw);
  sort?.addEventListener('change', draw);
  draw();
}

function renderCreatedOrders(){
  const root = document.getElementById('createdOrders');
  if (!root) return;
  const orders = load(STORE.orders, []);
  root.innerHTML = '';
  if (!orders.length) { root.innerHTML = '<div class="empty">Вы ещё не публиковали заказы. Нажмите кнопку «Разместить заказ».</div>'; return; }
  orders.forEach(item => root.appendChild(createCard(item)));
  bindCardEvents(root);
}

function renderAbout(){
  const must = document.getElementById('mustList');
  if (must) must.innerHTML = MUST_HAVE.map(item => `<li>${item}</li>`).join('');
  const team = document.getElementById('teamGrid');
  if (team) {
    team.innerHTML = TEAM.map(member => `
      <article class="member-card">
        <div class="member-avatar">${member.initials}</div>
        <div>
          <h4>${member.name}</h4>
          <div class="member-role">${member.role}</div>
          <p>${member.text}</p>
        </div>
      </article>
    `).join('');
  }
}

function openModal(type, payload={}){
  const backdrop = document.getElementById('modalBackdrop');
  const title = document.getElementById('modalTitle');
  const body = document.getElementById('modalBody');
  if (!backdrop || !title || !body) return;

  if (type === 'login') {
    title.textContent = 'Войти в hihi';
    body.innerHTML = `
      <form id="loginForm" class="form-grid">
        <div class="field"><label>Имя</label><input name="name" required placeholder="Например, Михаил"></div>
        <div class="field"><label>Почта вуза</label><input type="email" name="email" required placeholder="student@edu.ru"></div>
        <div class="field"><label>Пароль</label><input type="password" name="password" required placeholder="••••••••"></div>
        <div class="helper">Это демонстрационный вход: данные хранятся только в вашем браузере.</div>
        <div class="form-actions"><button type="button" class="btn btn-ghost" id="openRegisterAlt">Регистрация</button><button class="btn btn-primary">Войти</button></div>
        <div class="notice" id="modalNotice"></div>
      </form>`;
    backdrop.classList.add('show');
    document.getElementById('openRegisterAlt').onclick = () => openModal('register');
    document.getElementById('loginForm').onsubmit = e => {
      e.preventDefault();
      const user = Object.fromEntries(new FormData(e.target).entries());
      save(STORE.user, user);
      showNotice('Добро пожаловать!');
      updateHeader();
      setTimeout(closeModal, 700);
    };
  }

  if (type === 'register') {
    title.textContent = 'Регистрация';
    body.innerHTML = `
      <form id="registerForm" class="form-grid">
        <div class="field"><label>Имя</label><input name="name" required></div>
        <div class="field"><label>Роль</label><select name="role"><option>Студент</option><option>Преподаватель</option><option>Исполнитель</option></select></div>
        <div class="field"><label>Почта вуза</label><input type="email" name="email" required placeholder="example@edu.ru"></div>
        <div class="field"><label>Пароль</label><input type="password" name="password" required></div>
        <div class="form-actions"><button class="btn btn-primary">Создать аккаунт</button></div>
        <div class="notice" id="modalNotice"></div>
      </form>`;
    backdrop.classList.add('show');
    document.getElementById('registerForm').onsubmit = e => {
      e.preventDefault();
      const user = Object.fromEntries(new FormData(e.target).entries());
      save(STORE.user, user);
      showNotice('Аккаунт создан!');
      updateHeader();
      setTimeout(closeModal, 700);
    };
  }

  if (type === 'createOrder') {
    title.textContent = 'Разместить заказ';
    body.innerHTML = `
      <form id="orderForm" class="form-grid">
        <div class="field"><label>Название заказа</label><input name="title" required placeholder="Например, нужна презентация по менеджменту"></div>
        <div class="field"><label>Описание</label><textarea name="description" required placeholder="Опишите задачу, дедлайн и требования"></textarea></div>
        <div class="field"><label>Теги (через запятую)</label><input name="tags" placeholder="Презентация, Маркетинг, Срочно"></div>
        <div class="field"><label>Бюджет</label><input name="price" required placeholder="Например, 2 500 ₽"></div>
        <div class="form-actions"><button class="btn btn-primary">Опубликовать</button></div>
        <div class="notice" id="modalNotice"></div>
      </form>`;
    backdrop.classList.add('show');
    document.getElementById('orderForm').onsubmit = e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const user = load(STORE.user, { name:'Новый пользователь' });
      const order = {
        id:'u' + Date.now(), type:'order', tag:'Заказ', color:'violet',
        title:fd.get('title'), description:fd.get('description'),
        meta:String(fd.get('tags') || '').split(',').map(v => v.trim()).filter(Boolean),
        price:fd.get('price'), rating:'5.0', reviews:'заказ открыт', author:user.name, role:'Заказчик'
      };
      if (!order.meta.length) order.meta = ['Новый заказ'];
      save(STORE.orders, [order, ...load(STORE.orders, [])]);
      showNotice('Заказ опубликован и сохранён в браузере.');
      renderListPage('orders', 'ordersGrid', 'ordersSearch', 'ordersSort');
      renderCreatedOrders();
      setTimeout(closeModal, 750);
    };
  }

  if (type === 'contact') {
    title.textContent = 'Откликнуться';
    body.innerHTML = `
      <form id="contactForm" class="form-grid">
        <div class="field"><label>Объявление</label><input value="${payload.title || ''}" readonly></div>
        <div class="field"><label>Сообщение</label><textarea name="message" required placeholder="Здравствуйте! Готов(а) помочь с этой задачей."></textarea></div>
        <div class="form-actions"><button class="btn btn-primary">Отправить отклик</button></div>
        <div class="notice" id="modalNotice"></div>
      </form>`;
    backdrop.classList.add('show');
    document.getElementById('contactForm').onsubmit = e => {
      e.preventDefault();
      showNotice('Отклик отправлен. В реальном проекте здесь будет чат / уведомления.');
      setTimeout(closeModal, 700);
    };
  }
}

function showNotice(text){
  const el = document.getElementById('modalNotice');
  if (el) { el.textContent = text; el.classList.add('show'); }
}
function closeModal(){ document.getElementById('modalBackdrop')?.classList.remove('show'); }

function initHeader(){
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  toggle?.addEventListener('click', () => nav.classList.toggle('show'));
  document.querySelectorAll('[data-logout]').forEach(btn => btn.onclick = () => { localStorage.removeItem(STORE.user); updateHeader(); });
}

function initModals(){
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  document.getElementById('modalBackdrop')?.addEventListener('click', e => { if (e.target.id === 'modalBackdrop') closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  document.querySelectorAll('[data-open]').forEach(btn => btn.addEventListener('click', () => openModal(btn.dataset.open)));
}

function initSubscribe(){
  document.querySelectorAll('.subscribe-form').forEach(form => {
    form.onsubmit = e => {
      e.preventDefault();
      const email = form.querySelector('input')?.value.trim();
      if (!email) return;
      const subs = load(STORE.subs, []);
      if (!subs.includes(email)) subs.push(email);
      save(STORE.subs, subs);
      const notice = form.parentElement.querySelector('.notice');
      if (notice) { notice.textContent = 'Спасибо! Подписка сохранена.'; notice.classList.add('show'); }
      form.reset();
    };
  });
}

function init(){
  updateHeader();
  initHeader();
  initModals();
  initSubscribe();
  renderFeatured();
  renderHeroSearch();
  renderAbout();
  renderCreatedOrders();
  renderListPage('tutors', 'tutorsGrid', 'tutorsSearch', 'tutorsSort');
  renderListPage('materials', 'materialsGrid', 'materialsSearch', 'materialsSort');
  renderListPage('exams', 'examsGrid', 'examsSearch', 'examsSort');
  renderListPage('jobs', 'jobsGrid', 'jobsSearch', 'jobsSort');
  renderListPage('orders', 'ordersGrid', 'ordersSearch', 'ordersSort');
}

document.addEventListener('DOMContentLoaded', init);
