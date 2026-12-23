const projects = [
  {
    id:'parallax',
    title:'Параллакс',
    type:'Интерактивный сайт',
    cover:'parallax', size:[2600, 1281],
    link:'https://radikaralya.github.io/2module2kurs/#home',
    opening:[
      ['px-lens.mp4','У стен есть глаза. Линза для обмена зрением со стеной',1152,720],
      ['px-exchange.mp4','На минуту стена видит мир вашими глазами. А вы видите, как сжимается бетон.',1600,486]
    ],
    summary:'Линза для обмена зрением со стеной',
    task:'Покупателю трудно представить, как работает вымышленная линза для обмена зрением со стеной. Как дать ему испытать её до покупки?',
    solution:'Превратила знакомство с линзой в пробный сеанс. Сначала посетитель учится читать линии нагрузки, затем проходит внутрь стены и выбирает, где измерить сжатие.',
    result:'В конце сеанса сайт сравнивает замеры у основания, под опорой и на стыке плит. Из отчёта можно перейти к выбору комплекта.',
    blocks:[
      {title:'Отклик стены',text:'Если провести линзой по стене, внутри неё проступят линии нагрузки. Там, где бетон сжат сильнее, линии сближаются.',
       frames:[
         ['px-laptop.mp4','Переходы между разделами сайта на ноутбуке',1440,950],
         ['px-response.mp4','Линии сжатия меняют форму в поле зрения линзы',1152,598]
       ]},
      {title:'Устройство линзы',text:'При прокрутке линза разбирается на части. Под куполом видны волокна, которые превращают давление в световой сигнал.',
       frames:[['px-parts.mp4','Линза крупным планом и в разобранном виде',1042,520]]},
      {title:'Зрительный нерв',text:'По нажатию на кнопку вдоль волокон пробегает импульс. Следом открывается проход внутрь стены.',
       frames:[['px-nerve.mp4','Запуск импульса и переход от волокон к бетону',1440,810]]},
      {title:'Минута внутри стены',text:'У основания здания, под опорой и на стыке плит можно измерить сжатие. Когда зрение возвращается, сайт собирает три замера в один отчёт.',
       frames:[['px-measure.mp4','Скринкаст прохождения трёх участков стены и итоговый отчёт']]},
      {title:'Полевой комплект',text:'Футляр можно открыть, линзу повернуть и примерить к ладони, чтобы оценить её размер.',
       frames:[['kit.mp4','Футляр, вращение линзы и примерка к ладони',1800,600]]},
      {title:'Мобильная версия',text:'На телефоне линзу можно вести пальцем по бетону. Внутри стены тот же жест поворачивает взгляд.',
       frames:[
         ['px-touch.mp4','Три фрагмента мобильного сайта со сканером, импульсом и замером под опорой',1320,824],
         ['px-mobile.mp4','Навигация, комплект и корзина на экранах телефона',1280,884]
       ]},
      {title:'Плакаты',text:'Три мотива с сайта перешли на плакаты. Таймер отсчитывает минуту обмена, линии складываются в зрачок и сжимаются под нагрузкой.',
       frames:[
         ['px-posters.mp4','Минута обмена, Что видит стена? и Сжатие',1140,546],
         ['px-end.mp4','Анимированная надпись «Параллакс»',1600,536]
       ]}
    ]
  },
  {
    id:'unveil',
    title:'UNVEIL',
    type:'Интерактивный лонгрид',
    cover:'unveil', size:[2600, 1842],
    link:'https://kinescope.io/uiFWwXhfvKfBgB6K1gi5D2',
    action:'Смотреть скринкаст',
    extra:['Макет в Figma','https://www.figma.com/design/LPoHuKSfmfkW7X5MhaYvuq/2-%D0%BA%D1%83%D1%80%D1%81?node-id=0-1'],
    summary:'Как меняется смысл знакомых знаков',
    task:'Почему один человек видит в шестиконечной звезде украшение, а другой — оберег? Задача лонгрида — показать, как меняется смысл знакомого знака.',
    solution:'Взяла один знак, гексаграмму, и сопоставила её трактовки в разных традициях. При прокрутке знак поворачивается, а его контуры повторяются в буквах и иллюстрациях.',
    result:'Собрала на Tilda лонгрид из шести глав. От первого впечатления читатель переходит к архиву семи символов и примерам из кино, музыки и моды.',
    blocks:[
      {title:'Маршрут читателя',text:'В первой главе читатель задаётся вопросом, что он видит в символе. После знакомства с историей знаков можно пройти тест «Найди свой знак».',frames:[['unveil-route','Шесть глав UNVEIL, от первого взгляда до личного выбора',2400,1700]]},
      {title:'Визуальный язык',layout:'pairs',frames:[['signs','Одна форма, разные смыслы', 2600, 1842],['research','Визуальное исследование', 2600, 1842],['trace','Символ как след', 2600, 1842],['unveil-type','Типографика, палитра и графика', 2600, 1842]]},
      {title:'Движение знака',text:'При прокрутке символы поворачиваются. Их контуры повторяются в буквах и тонких линиях иллюстраций.',
       frames:[['symbol.mp4','Объёмный знак'],['meanings','Магия, защита, страх, вера', 1440, 606]]},
      {title:'Страницы лонгрида',frames:[['layouts','Десктопный макет лонгрида', 2600, 1842]]},
      {layout:'pairs',frames:[['unveil-mobile','Мобильные экраны', 2600, 1842],['unveil-notebook','Лонгрид на ноутбуке', 2600, 1842]]},
      {frames:[['unveil-pair','Интерфейс на двух устройствах', 2600, 1463]]}
    ]
  },
  {
    id:'lucid',
    title:'Lucid Nocturne',
    type:'Веб-плакат, 3D и книга',
    cover:'lucid', size:[1920, 1360],
    link:'https://radikaralya.github.io/module3_kod/',
    action:'Открыть веб-плакат',
    extra:['Книга и 3D на HSE Design','https://hsedesign.ru/project/lucid-nocturne-anomalnoe-prostranstvo-482b2c59c0334cb38176599d05ad31a2'],
    summary:'Ночная смена на исследовательской станции',
    task:'Как передать тревогу оператора, который постепенно перестаёт доверять изображению на мониторе?',
    solution:'Дала зрителю пульт с четырьмя камерами. Сначала он ищет аномалии в комнатах, затем сравнивает искажённые лица и собирает фоторобот. Даже верная комбинация приводит к сбою.',
    result:'Получилась история в трёх форматах. Веб-плакат даёт пройти ночную смену, 3D-модель показывает станцию целиком, а книга связывает планы этажей с записями оператора.',
    blocks:[
      {title:'Начать наблюдение',text:'За красной кнопкой открывается инструкция. В распоряжении оператора четыре камеры и план здания. Задача — заметить в кадре то, чего там быть не должно.',
       frames:[
         ['ln-intro.mp4','Запуск веб-плаката и переход к пульту наблюдения',1440,700],
         ['ln-camera.mp4','Переключение камер и обнаружение аномалии в гостиной',1440,814]
       ]},
      {title:'Тест на распознавание',text:'На экране два портрета. Нужно выбрать искажённое лицо. С каждым шагом отличить его от исходного всё труднее.',
       frames:[['ln-faces.mp4','Три этапа теста с искажением портретов',1440,646]]},
      {title:'Архив и дневник',text:'У каждой отметки на айсберге свой архив. В дневнике оператора можно открыть записи за разные даты. Текст последней записи меняется прямо на экране.',
       frames:[
         ['ln-archive.mp4','Раскрытие четырёх уровней архива',1440,646],
         ['ln-diary.mp4','Записи оператора и сбой в дневнике',1440,704]
       ]},
      {title:'Фоторобот',text:'Стрелки меняют местами фрагменты портрета. Как только лицо собрано, изображение даёт сбой и на его месте появляется другое.',
       frames:[['ln-portrait.mp4','Сборка фоторобота и подмена лица в финале',1440,948]]},
      {title:'Макеты плаката',text:'Версии для компьютера, телефона и планшета.',layout:'pairs',frames:[['lucid-layout','Интерфейс системы',1920,1360],['cameras','Камеры и искажения лиц',1920,1360],['lucid-phone','Мобильная версия плаката',1920,1360],['lucid-pad','Интерфейс на планшете',1920,1360]]},
      {title:'Аномальное пространство',text:'Трёхмерная модель станции в Blender. Каждому этапу исследования соответствует свой этаж и цвет освещения.',
       frames:[['tower.mp4','Вид на станцию с улицы']]},
      {layout:'screens',frames:[['watch.mp4','Наблюдение'],['analysis.mp4','Анализ'],['darkroom.mp4','Фотолаборатория']]},
      {layout:'triptych',frames:[['blue','Комната наблюдения', 1920, 1036],['green','Мониторы лаборатории', 1920, 1609],['red','Фотографии аномалий', 1920, 1679]]},
      {title:'Книга о станции',text:'Формат 148 × 210 мм. Три этажа задают последовательность глав. В разворотах чередуются виды помещений, планы и архивные записи. Шрифты Chetty и American Typewriter.',
       frames:[['book-intro','Обложка книги', 2600, 1842]]},
      {layout:'pairs',frames:[['book-cover','Заброшенное здание', 2600, 1842],['book-plan','Расположение помещений', 2600, 1842],['book-blue','Первый этаж', 2600, 1842],['book-lab','Лаборатория анализа', 2600, 1842],['book-green','Записи о наблюдениях', 2600, 1842],['book-red','Фотолаборатория', 2600, 1842],['book-room','Рабочее место', 2600, 1842],['book-notes','Архив материалов', 2600, 1842]]},
      {frames:[['book-all','Все развороты книги', 2600, 1842]]}
    ]
  },
  {
    id:'vlipli',
    title:'Влипли',
    type:'Медиа о дружбе',
    cover:'vlipli', size:[1800, 900],
    opening:[
      ['friends-01.mp4','Пластилиновые герои вокруг названия «Влипли»',1440,590],
      ['friends-02','«Влипли» — медиа о том, как заговорить первым, позвать друга и подружиться с камнем.',1920,326]
    ],
    link:'https://hseadc.github.io/vlipli/',
    extra:['Проект на HSE Design','https://hsedesign.ru/project/vlipli-media-o-druzhbe-2bcdafb562914a898314b0b45c309891'],
    summary:'Как написать другу после долгого молчания',
    task:'Совет «просто напиши» мало помогает, если непонятно, с чего начать разговор. Как помочь читателю подобрать первые слова?',
    solution:'Построили навигацию вокруг знакомых ситуаций. Например, к вопросу «Давно не писали друг другу?» подобрали истории, варианты сообщений и идеи для встречи.',
    result:'В медиа можно найти подсказку по ситуации, ключевому слову или через историю пластилинового героя. Статьи и карточки адаптированы для телефона.',
    role:'Редактировала исследование, подготовила презентацию и вместе с командой разрабатывала дизайн сайта и фирменный стиль медиа.',
    team:'Анастасия Сим, Лёша Гудков и Ксения Москаленко',
    blocks:[
      {title:'С чего начать?',text:'На главной можно выбрать, чего сейчас хочется. Например, найти повод поговорить или придумать, чем заняться вместе. А если запомнился только камень, его можно найти по одному слову.',
       frames:[
         ['friends-03.mp4','Главная страница «Влипли» на ноутбуке',1440,864],
         ['friends-04.mp4','Что тебе сейчас хочется? Выбор темы на главной',1440,778],
         ['friends-05.mp4','Поиск по слову «камень»',1440,692]
       ]},
      {title:'Друзья',text:'Камня зовут Лёша. У него, как и у каждого персонажа, есть своя страница с историей и советами о дружбе.',
       frames:[
         ['friends-06.mp4','Знакомство с камнем Лёшей',1440,864],
         ['friends-07','Друзья Лёши, от ракушки до конверта',1920,1256],
         ['friends-08.mp4','Кислица, соседка на подоконнике. Страница на телефоне',1120,676]
       ]},
      {title:'Давно не писали друг другу?',text:'Статьи собраны по ситуациям. Внутри есть примеры первых сообщений и идеи для встречи.',
       frames:[
         ['friends-09','Темы статей о дружбе',1920,694],
         ['friends-10.mp4','Подборка статей для тех, кто давно не общался',1440,956],
         ['friends-11.mp4','Как начать переписку с общего воспоминания',1440,1036],
         ['friends-12.mp4','Как позвать друга и чем заняться вместе',1440,986]
       ]},
      {title:'На полях',text:'Вокруг текста появляются рисунки маркером. На главной можно перелистывать истории и мять пластилиновые фигурки.',
       frames:[
         ['friends-13.mp4','Маркерные рисунки на полях',1440,790],
         ['friends-14.mp4','Анимация на полях мобильной страницы',1440,1140],
         ['friends-15.mp4','Карусель историй на главной странице',1440,792],
         ['friends-16.mp4','Пластилиновые фигурки меняют форму при наведении',1440,564]
       ]},
      {title:'Сайт в движении',text:'В скринкасте видно, как открыть карточку друга, перейти к статьям и посмотреть те же страницы на телефоне.',
       frames:[
         ['vl-site.mp4','Скринкаст сайта «Влипли» с выбором персонажа, статьями и мобильной версией'],
         ['friends-17','Финальный слайд с книгой и лягушкой на экранах телефонов',1920,1042]
       ]}
    ]
  },
  {
    id:'morphe',
    title:'MORPHE',
    type:'Интернет-магазин',
    cover:'morphe', size:[1800, 1275],
    link:'https://radikaralya.github.io/kod4module/',
    summary:'Магазин с конструктором коллекционных наборов',
    task:'Как показать, что слайм, кольцо и брелок — части одной коллекции, и при этом дать покупателю собрать собственный набор?',
    solution:'Дала предметам каждой серии общее имя и цвет. В разделе «Свой MORPH» поставила три карточки рядом, чтобы любой предмет можно было заменить по отдельности.',
    result:'В магазине шесть коллекций. Покупатель может собрать комплект одной серии или сочетать предметы из разных серий, не возвращаясь в каталог.',
    blocks:[
      {title:'Собрать набор',text:'Слайм и брелок из зелёной серии UFO, кольцо из коллекции BLOOD. При замене брелока остальные предметы остаются на экране, чтобы сразу оценить сочетание.',frames:[['morph-builder','Собранный набор и выбор брелока из шести коллекций',1680,1355]]},
      {title:'Каталог',frames:[['shop.mp4','Просмотр товаров MORPHE'],['morphe-shop','Страницы каталога украшений', 1800, 1275]]},
      {title:'Мобильная версия',frames:[['morphe-mobile','Мобильные экраны магазина', 1800, 1276]]}
    ]
  }
]

const home = document.querySelector('#home')
const gallery = document.querySelector('#gallery')
const article = document.querySelector('#project')
const controls = document.querySelectorAll('.views button')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const arrow = '<i class="arrow" aria-hidden="true"></i>'
const dialog = document.querySelector('dialog')
const image = dialog.querySelector('img')
let slides = []
let current = 0

gallery.innerHTML = projects.map((work, index) => `
  <a class="card ${work.id}" href="#${work.id}">
    <div class="art"><img src="media/${work.cover}.webp" width="${work.size[0]}" height="${work.size[1]}" alt="" ${index>1 ? 'loading="lazy"' : 'fetchpriority="high"'}></div>
    <div class="caption"><div><h3>${work.title}</h3><span>${work.summary}</span></div><div class="caption-end"><span>${work.type}</span>${arrow}</div></div>
  </a>`).join('')

// Знаки для указателя проектов. Линза, гексаграмма, камера, друзья и кольцо.
const signs = {
  parallax: '<path d="M2 16Q16-2 30 16Q16 34 2 16Z"/><circle cx="16" cy="16" r="6.3"/><circle cx="16" cy="16" r="2.6" fill="currentColor" stroke="none"/>',
  unveil: '<path d="M16 2 28 23H4ZM16 30 4 9H28Z"/>',
  lucid: '<path d="m3 13 5-10 21 9-5 10zM6 15l-1 5 5 2 2-4m6 2v3c0 3 2 4 4 4h6m0-4v7"/><path d="m4 10 21 9"/>',
  vlipli: '<circle cx="11" cy="17" r="9.3"/><circle cx="21" cy="15" r="9.3"/><path d="M6 15v1m3-2v1m-2 5q2 2 4 0M23 12v1m3 0v1m-4 3q1 2 3 1"/>',
  morphe: '<ellipse cx="16" cy="18" rx="8" ry="12" transform="rotate(42 16 18)"/><ellipse cx="16" cy="18" rx="5" ry="9" transform="rotate(42 16 18)"/><path d="m8 2 1.5 4L14 7.5 9.5 9 8 13 6.5 9 2 7.5 6.5 6Z" fill="currentColor"/>'
}
const guide = document.querySelector('.index')
const cards = [...gallery.querySelectorAll('.card')]
const positions = projects.map((work,index) => {
  const button = document.createElement('button')
  button.innerHTML = `<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">${signs[work.id]}</svg>${work.title}<i class="arrow"></i>`
  button.addEventListener('click', () => {
    cards[index].focus({preventScroll:true})
    cards[index].scrollIntoView({block:'center',behavior:motion.matches ? 'auto' : 'smooth'})
  })
  guide.append(button)
  return button
})

let activeIndex = -1
function highlight() {
  if (home.hidden || gallery.classList.contains('list')) return
  const next = cards.findIndex(card => card.getBoundingClientRect().bottom >= innerHeight * .42)
  const index = next === -1 ? cards.length-1 : next
  if (index === activeIndex) return
  activeIndex = index
  positions.forEach((button,i) => button.setAttribute('aria-current', i === index))
}
window.addEventListener('scroll',highlight,{passive:true})
window.addEventListener('resize',highlight)

controls.forEach((button, index) => {
  button.addEventListener('click', () => {
    gallery.classList.toggle('list', index === 1)
    controls.forEach(item => item.setAttribute('aria-pressed', item === button))
    highlight()
  })
})

const observer = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    if (isIntersecting) target.classList.add('visible')
  }
}, {rootMargin:'0px 0px 30px 0px'})
document.querySelectorAll('.card, .about').forEach(item => observer.observe(item))

function external(label, url, style = '') {
  return `<a class="${style}" href="${url}" rel="noopener" target="_blank">${label} ${arrow}</a>`
}

function frame([name, alt, width, height]) {
  if (name.endsWith('.mp4')) {
    if (width && height) {
      return `<figure class="animation" style="aspect-ratio:${width}/${height}">
        <video width="${width}" height="${height}" muted loop playsinline preload="none" poster="media/${name.replace('.mp4','-poster.jpg')}" aria-label="${alt}" src="media/${name}"></video>
        <button type="button" class="toggle" aria-label="Запустить анимацию" aria-pressed="false"></button>
      </figure>`
    }
    return `<figure><video controls muted loop playsinline preload="none" poster="media/${name.replace('.mp4','-poster.jpg')}" aria-label="${alt}" src="media/${name}"></video></figure>`
  }
  const index = slides.push({src:'media/'+name+'.webp',alt}) - 1
  return `<figure><button data-slide="${index}" aria-label="Увеличить — ${alt}">
    <img width="${width}" height="${height}" loading="lazy" src="${slides[index].src}" alt="${alt}"></button></figure>`
}

function chapters(blocks) {
  const groups = []
  for (const {title,text,frames,layout=''} of blocks) {
    if (title || !groups.length) groups.push({title,text,rows:[]})
    groups.at(-1).rows.push(`<div class="frames ${layout}">${frames.map(frame).join('')}</div>`)
  }
  return groups.map(({title,text,rows}) => `
    <section class="chapter split">
      <div class="copy"><h2>${title}</h2>${text ? '<p>'+text+'</p>' : ''}</div>
      <div class="stack">${rows.join('')}</div>
    </section>`).join('')
}

function view(index) {
  current = (index + slides.length) % slides.length
  const slide = slides[current]
  image.src = slide.src
  image.alt = slide.alt
  dialog.querySelector('p').textContent = slide.alt + '  (' + (current+1) + '/' + slides.length + ')'
}
article.addEventListener('click',event => {
  const button = event.target.closest('[data-slide]')
  if (!button) return
  view(Number(button.dataset.slide))
  dialog.showModal()
})
dialog.querySelector('.close').onclick = () => dialog.close()
dialog.querySelector('.prev').onclick = () => view(current-1)
dialog.querySelector('.next').onclick = () => view(current+1)
dialog.addEventListener('keydown',event => {
  if (event.key === 'ArrowLeft') view(current-1)
  if (event.key === 'ArrowRight') view(current+1)
})
let startX
dialog.addEventListener('touchstart',event => {startX=event.touches[0].clientX})
dialog.addEventListener('touchend',event => {
  const delta = event.changedTouches[0].clientX-startX
  if (Math.abs(delta)>65 && (window.visualViewport?.scale ?? 1)===1) view(current-Math.sign(delta))
})

const playback = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    if (!isIntersecting || document.hidden) target.pause()
    else if (!motion.matches && !target.dataset.stopped) target.play().catch(() => {})
  }
}, {threshold:0.35})

function showCase(work) {
  const next = projects[(projects.indexOf(work)+1) % projects.length]
  slides=[]
  article.innerHTML = `
    <a class="back" href="#projects">← Все проекты</a>
    <div class="opening split">
    <div class="summary">
      <div class="case-type">${work.type}</div>
      <h1 tabindex="-1">${work.title}</h1>
      <div class="links">
        ${external(work.action || 'Открыть сайт', work.link, 'button')}
        ${work.extra ? external(...work.extra) : ''}
      </div>
    </div>
    <dl class="story">
      ${work.role ? '<div><dt>Мой вклад</dt><dd>'+work.role+'</dd></div>' : ''}
      <div><dt>Задача</dt><dd>${work.task}</dd></div>
      <div><dt>Решение</dt><dd>${work.solution}</dd></div>
      <div><dt>Результат</dt><dd>${work.result}</dd></div>
      ${work.team ? '<div><dt>Команда</dt><dd>'+work.team+'</dd></div>' : ''}
    </dl>
    <div class="cover">${(work.opening || [[work.cover,work.title,...work.size]]).map(frame).join('')}</div>
    </div>
    ${chapters(work.blocks)}
    <div class="more"><a href="#projects">← Все проекты</a>
      <a href="#${next.id}">${next.title} →</a>
    </div>`
  article.querySelectorAll('.animation').forEach(item => {
    const video = item.querySelector('video')
    const button = item.querySelector('.toggle')
    const sync = () => {
      button.setAttribute('aria-pressed', String(!video.paused))
      button.setAttribute('aria-label', video.paused ? 'Запустить анимацию' : 'Пауза')
    }
    video.addEventListener('play',sync)
    video.addEventListener('pause',sync)
    button.onclick = () => {
      if (video.paused) {
        delete video.dataset.stopped
        video.play().catch(sync)
      } else {
        video.dataset.stopped = 'true'
        video.pause()
      }
    }
  })
  article.querySelectorAll('video').forEach(video => playback.observe(video))
  article.querySelectorAll('figure').forEach(item => observer.observe(item))
  article.querySelector('h1').focus({preventScroll:true})
}

motion.addEventListener('change', () => {
  if (motion.matches) article.querySelectorAll('video').forEach(video=>video.pause())
})
const title = document.title
let previousCase
function route() {
  const id = location.hash.slice(1)
  const work = projects.find(p => p.id === id)
  const wasHome = !home.hidden
  dialog.close()
  playback.disconnect()
  article.querySelectorAll('figure').forEach(item => observer.unobserve(item))
  article.querySelectorAll('video').forEach(v=>v.pause())
  article.replaceChildren()
  article.hidden = !work
  home.hidden = !!work
  document.title = work ? work.title + ' — Анастасия Сим' : title
  if (work) {
    showCase(work)
    window.scrollTo(0,0)
  } else {
    const target = document.getElementById(id) || document.body
    if (previousCase && (id === 'projects' || !id)) {
      const card = gallery.querySelector('.'+ previousCase)
      card.focus({preventScroll:true})
      card.scrollIntoView({block:'center'})
    } else {
      target.scrollIntoView({behavior:wasHome && !motion.matches ? 'smooth' : 'auto'})
    }
  }
  highlight()
  previousCase = work?.id
}
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]')
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  if (link.closest('header') || link.hash==='#top') previousCase = null
  if (location.hash !== link.hash) history.pushState(null,'',link.hash)
  route()
})
history.scrollRestoration = 'manual'
window.addEventListener('popstate',route)
route()
