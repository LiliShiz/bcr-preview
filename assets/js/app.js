/* Квиз-калькулятор «Дома BC-RISE», вариант v3d: 3D-дом строится по ответам.
   Шаги идут в порядке стройки: площадь → грунт/фундамент → готовность → участок → старт.
   5 шагов → сводка без ПДн → Telegram / MAX / звонок. Цен на сайте нет: смета по запросу.
   Персональные данные не собираем: в сообщение уходят только ответы и код кампании. */
(function () {
  'use strict'

  /* ---------- Конфиг (плейсхолдеры: пусто = ещё не дали) ---------- */
  var CFG = {
    TG_USERNAME: '',   // [TG_USERNAME] без @
    MAX_LINK: '',      // [MAX_LINK] полная ссылка
    PHONE: '+7 (343) 382-16-92',
    TEL: 'tel:+73433821692',
    METRIKA_ID: 0,     // номер счётчика: пока 0, Метрика и плашка про cookies не включаются
  }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  var hasG = typeof window.gsap !== 'undefined'
  var $ = function (s, r) { return (r || document).querySelector(s) }
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)) }

  /* ---------- UTM → код в сообщении (без ПДн) ---------- */
  var store = {}
  try { store = JSON.parse(sessionStorage.getItem('bcr_utm') || '{}') } catch (e) { store = {} }
  var qs = new URLSearchParams(location.search)
  // новый переход с рекламы целиком заменяет старые метки: чужая кампания не должна прилипнуть к новому yclid
  var MARKS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'yclid']
  if (MARKS.some(function (k) { return qs.has(k) })) {
    store = {}
    MARKS.forEach(function (k) { if (qs.get(k)) store[k] = qs.get(k).slice(0, 80) })
  }
  try { sessionStorage.setItem('bcr_utm', JSON.stringify(store)) } catch (e) { /* приватный режим */ }
  // код заявки виден человеку в тексте сообщения; без рекламных меток его нет
  function refCode() { return [store.utm_campaign, store.utm_content, store.yclid].filter(Boolean).map(function (x) { return String(x).slice(0, 40) }).join('-') }
  function refLine() { var c = refCode(); return c ? 'Код заявки: ' + c : '' }

  var goals = (window.__bcr = { goals: [], lastMessage: null })
  function goal(name) {
    goals.goals.push(name)
    if (window.ym && CFG.METRIKA_ID) window.ym(CFG.METRIKA_ID, 'reachGoal', name)
  }
  var goalSent = {}
  function goalOnce(name) { if (!goalSent[name]) { goalSent[name] = 1; goal(name) } }

  /* ---------- Шаги ---------- */
  var STEPS = [
    {
      key: 'area', kind: 'area',
      title: 'Какая площадь нужна?',
      hint: 'Можно примерно. Схема покажет дом такого размера.',
      options: [
        { v: 'a80', big: '80', sub: 'до 90 м²', short: 'около 80 м²' },
        { v: 'a100', big: '100', sub: '90–110 м²', short: 'около 100 м²', tag: 'чаще ищут' },
        { v: 'a120', big: '120', sub: '110–135 м²', short: 'около 120 м²' },
        { v: 'a150', big: '150', sub: '135–150 м²', short: 'около 150 м²' },
      ],
      extra: { v: 'other', label: 'Свой проект или больше 150 м²', short: 'свой проект или больше 150 м²' },
    },
    {
      key: 'base', kind: 'list',
      title: 'Что известно про грунт?',
      hint: 'От грунта зависит фундамент: утеплённая плита (УШП) или сваи. ',
      options: [
        { v: 'unknown', label: 'Пока не знаю', sub: 'Подберём фундамент, когда узнаем грунт', short: 'подобрать по грунту' },
        { v: 'geo', label: 'Есть геология участка', sub: 'Пришлите отчёт в чат вместе с ответами', short: 'по геологии' },
        { v: 'ushp', label: 'Хочу плиту УШП', sub: 'Сделаем, если грунт позволяет', short: 'УШП' },
        { v: 'piles', label: 'Хочу сваи', sub: 'Буронабивные с ростверком или забивные', short: 'сваи' },
      ],
    },
    {
      key: 'pack', kind: 'list',
      title: 'До какой готовности считать?',
      hint: 'Можно сравнить оба варианта.',
      options: [
        { v: 'turnkey', label: 'Под ключ', sub: 'От фундамента до отделки: вешаете шторы и заезжаете', short: 'под ключ' },
        { v: 'warm', label: 'Тёплый контур', sub: 'Стены, кровля, окна и входная дверь. Без отделки', short: 'тёплый контур' },
        { v: 'undecided', label: 'Посчитать оба варианта', sub: 'Под ключ и тёплый контур', short: 'под ключ и тёплый контур' },
      ],
    },
    {
      key: 'site', kind: 'list',
      title: 'Где будет стройка?',
      hint: 'Строим в Екатеринбурге и до 50 км от него.',
      options: [
        { v: 'near', label: 'Участок в Екатеринбурге или до 50 км', short: 'до 50 км', ico: 'in' },
        { v: 'far', label: 'Участок дальше 50 км', sub: 'Дом посчитаем, а про стройку в вашем районе ответим в чате', short: 'дальше 50 км', ico: 'out' },
        { v: 'none', label: 'Участка пока нет', sub: 'Посчитаем дом, фундамент добавим, когда будет участок', short: 'пока нет', ico: 'q' },
      ],
    },
    {
      key: 'start', kind: 'list', cols: 2,
      title: 'Когда хотите начать?',
      hint: 'Срок можно выбрать и позже.',
      options: [
        { v: 'winter', label: 'Этой зимой', short: 'этой зимой' },
        { v: 'spring', label: 'Весной 2027', short: 'весна 2027' },
        { v: 'summer', label: 'Летом или осенью 2027', short: 'лето или осень 2027' },
        { v: 'nodate', label: 'Пока присматриваюсь', short: 'без срока' },
      ],
    },
  ]
  var N = STEPS.length
  var A = {}            // ответы: key → value
  var district = ''
  var step = 0          // 0..4 вопросы, 5 = финал
  var started = false

  function opt(stepIdx, v) {
    var s = STEPS[stepIdx]
    if (s.extra && s.extra.v === v) return s.extra
    for (var i = 0; i < s.options.length; i++) if (s.options[i].v === v) return s.options[i]
    return null
  }
  function short(key) {
    var i = STEPS.findIndex(function (s) { return s.key === key })
    var o = A[key] ? opt(i, A[key]) : null
    return o ? o.short : ''
  }

  /* ---------- 3D-дом: мост квиз → сцена ---------- */
  // Сцена показывает ответы пройденных шагов. «Назад» = откат стройки.
  // Подпись этапа — то, что сцена строит сейчас (события start/done очереди), а не текущий вопрос.
  var h3dEl = $('#h3d')
  var APP_V = ((document.currentScript && document.currentScript.src) || '').replace(/^[^?]*/, '')
  var scene = null
  var builtLevel = 0      // сколько шагов достроено в сцене: 0..5, 6 = финал
  var SCALE = { a80: Math.sqrt(0.8), a100: 1, a120: Math.sqrt(1.2), a150: Math.sqrt(1.5), other: 1.25 }
  var GROUP_LEVEL = { none: 0, area: 1, base: 2, pack: 3, site: 4, start: 5, final: 6 }
  var STAGE_RU = { mark: 'разметка', dig: 'котлован', yard: 'завоз блока', sand: 'песчаная подушка', xps: 'утеплитель', piles: 'сваи', grill: 'ростверк',
    slab: 'плита', floor: 'перекрытие', walls: 'кладка стен', lintel: 'перемычки', belt: 'армопояс', gable: 'фронтоны', rafters: 'стропила',
    metal: 'кровля', win: 'окна и дверь', plaster: 'фасад', porch: 'крыльцо', deck: 'терраса', lawn: 'газон', path: 'дорожка', fence: 'забор',
    trees: 'деревья', season: 'сезон', dusk: 'вечер', light: 'свет в окнах', rush: 'ваш дом' }
  // дом уже стоит, меняются только сезон и свет: «Строим» здесь не пишем
  var AFTER_BUILD = { season: 1, dusk: 1, light: 1, gold: 1, door: 1, wopen: 1 }
  var rushing = false   // финал: сцена быстро достраивает дом, подпись не мелькает по этапам
  function fmt1(n) { return n.toFixed(1).replace('.0', '').replace('.', ',') }
  function answersUpTo(n) {
    var o = {}
    STEPS.forEach(function (s, i) { if (i < n && A[s.key]) o[s.key] = A[s.key] })
    return o
  }
  function sceneTargets(a, final) {
    var t = { mark: 0, fam: 0, famGo: 0, truckIn: 0, truckOut: 0, gold: 0, door: 0, wopen: 0, life: 0, dig: 0, yard: 0, sand: 0, xps: 0, piles: 0, grill: 0, slab: 0, floor: 0, walls: 0, lintel: 0, belt: 0, gable: 0,
      rafters: 0, metal: 0, win: 0, plaster: 0, porch: 0, deck: 0, lawn: 0, path: 0, fence: 0, trees: 0, season: 0, dusk: 0, light: 0,
      snow: 0, autumn: 0, spring: 0 }
    t.fam = 1                            // семья с машиной на участке с первого кадра
    if (a.area) t.mark = 1
    if (a.base) {
      t.dig = 1
      t.famGo = 1      // семья садится в машину и уезжает
      t.truckIn = 1    // приезжает КМУ с газоблоком
      t.yard = a.site ? 0 : 1   // стройплощадка исчезает, когда дошли до благоустройства
      if (a.base === 'piles') { t.piles = 1; t.grill = 1; t.floor = 1 } else { t.sand = 1; t.slab = 1; if (a.base === 'ushp') t.xps = 1 }
    }
    if (a.pack) {
      t.walls = t.lintel = t.belt = t.gable = t.rafters = t.metal = t.win = 1
      t.truckOut = 1   // после кровли кран складывается и машина уезжает
      if (a.pack !== 'warm') { t.plaster = 1; t.porch = 1; t.deck = 1 }
    }
    if (a.site) {
      t.lawn = 1; t.trees = 1
      // v14: дорожка к крыльцу с фонариками — часть отделки: в «тёплом контуре» (без крыльца) её нет
      if (a.site !== 'none') { t.fence = 1; if (a.pack !== 'warm') t.path = 1 }
    }
    if (a.start) {
      t.season = 1
      t.snow = a.start === 'winter' ? 1 : 0
      t.autumn = a.start === 'summer' ? 0.7 : 0   // «летом или осенью» — ранняя осень: берёзы частично желтеют
      t.spring = a.start === 'spring' ? 1 : 0
    }
    if (final) {
      // финалы по ТЗ: зима — ранние сумерки с подсветкой террасы; весна — ясный день; лето/осень/без срока — тёплое послеобеденное солнце, дверь открыта
      t.life = 1
      if (a.start === 'winter') { t.dusk = 0.9; t.light = 1 }
      else if (a.start === 'spring') { t.dusk = 0; t.light = 0; t.wopen = 1 }   // весной распахиваются окна на террасу
      else { t.gold = a.start === 'nodate' ? 0 : 1; t.light = 0; t.door = a.pack === 'warm' ? 0 : 1 }
    }
    return t
  }
  // подпись этапа (штамп в углу сцены): только факты плана и технологии
  function caption(a, final) {
    var s = SCALE[a.area] || 1
    var dims = s === 1 ? '12,4 × 10 м' : '≈ ' + fmt1(12.4 * s) + ' × ' + fmt1(10 * s) + ' м'
    if (final) {
      var st = { winter: 'Старт этой зимой', spring: 'Старт весной 2027', summer: 'Старт летом или осенью 2027', nodate: 'Срок выберете позже' }[a.start] || ''
      return ['Ваш дом · визуализация', st]
    }
    if (a.start) return ['Старт', { winter: 'Этой зимой', spring: 'Весной 2027', summer: 'Летом или осенью 2027', nodate: 'Срок выберете позже' }[a.start]]
    if (a.site) return {
      near: ['Участок', 'До 50 км от Екатеринбурга'],
      far: ['Участок', 'Дальше 50 км: ответим в чате'],
      none: ['Участок', 'Дом посчитаем и без участка'],
    }[a.site]
    if (a.pack) return {
      turnkey: ['Под ключ', 'Газобетон, металлическая кровля, фасад со штукатуркой'],
      warm: ['Тёплый контур', 'Газобетон, металлическая кровля, окна и дверь'],
      undecided: ['Сравним оба', 'На схеме — под ключ'],
    }[a.pack]
    if (a.base) return {
      ushp: ['Фундамент', 'УШП: песок, утеплитель, плита'],
      piles: ['Фундамент', 'Сваи и ростверк'],
      unknown: ['Фундамент', 'Плита или сваи: выберем по грунту'],
      geo: ['Фундамент', 'Плита или сваи: выберем по геологии'],
    }[a.base]
    if (a.area) return ['Разметка', s === 1 ? 'Дом 12,4 × 10 м, 102 м²' : 'Дом ' + dims + ' · схема']
    return ['Участок', 'Размер дома 12,4 × 10 м']
  }
  function tagTexts(a) {
    var s = SCALE[a.area] || 1
    return {
      dimW: (s === 1 ? '' : '≈ ') + fmt1(12.4 * s) + ' м', dimD: (s === 1 ? '' : '≈ ') + fmt1(10 * s) + ' м',
      found: { ushp: 'УШП', piles: 'сваи + ростверк', unknown: 'по грунту', geo: 'по геологии' }[a.base] || '',
      walls: 'газобетон 400 мм', office: 'кабинет', belt: 'армопояс', roof: 'кровля: металл',
      plaster: 'утеплитель + штукатурка', porch: 'крыльцо под навесом', terrace: s === 1 ? 'терраса 12,5 м²' : 'терраса',
    }
  }
  var lastCap = ''
  function setCaption(c) {
    var key = c.join('|')
    if (key === lastCap) return
    lastCap = key
    $('#h3dK').textContent = c[0]
    $('#h3dT').textContent = c[1]
    var cap = $('#h3dCap')
    cap.classList.remove('is-swap'); void cap.offsetWidth; if (!reduce) cap.classList.add('is-swap')
  }
  function renderCaption() {
    var final = builtLevel >= 6
    setCaption(caption(answersUpTo(Math.min(builtLevel, N)), final))
  }
  // события сцены: прогресс текущего этапа и «этап достроен»
  function onSceneEvent(ev) {
    var cap = $('#h3dCap')
    if (ev.type === 'ready') { sceneReady(); return }   // первый кадр сцены отрисован
    if (ev.type === 'progress') {
      if (!ev.key) return
      var back = ev.key.charAt(0) === '-', k = back ? ev.key.slice(1) : ev.key
      if (AFTER_BUILD[k]) { cap.classList.remove('is-building'); return }
      cap.classList.add('is-building')
      if (STAGE_RU[k]) $('#h3dB').textContent = (back ? 'Разбираем · ' : 'Строим · ') + STAGE_RU[k]
      $('#h3dBar').style.transform = 'scaleX(' + Math.max(0.02, Math.min(1, ev.p)).toFixed(3) + ')'
      return
    }
    if (ev.type === 'rush') { rushing = true; builtLevel = 6; renderCaption(); return }
    if (rushing && (ev.type === 'start' || ev.type === 'done') && scene && scene.rushing()) return
    if (ev.type === 'start') {   // подпись — этап, который сейчас строится (очередь), а не текущий вопрос
      builtLevel = GROUP_LEVEL[ev.group] || 0
      renderCaption()
      return
    }
    if (ev.type === 'done') {
      rushing = false
      builtLevel = GROUP_LEVEL[ev.group] || 0
      // финал без сумерек сцена закрывает событием группы «start»: на финале это уже «Ваш дом» (аудит F14)
      if (step >= N && builtLevel === 5) builtLevel = 6
      renderCaption()
      cap.classList.remove('is-building')
    }
  }
  function updateHouse(instant) {
    var final = step >= N
    var a = final ? A : answersUpTo(step)
    h3dEl.classList.toggle('is-night', final)
    if (scene) {
      scene.setScale(SCALE[a.area] || 1, instant)
      scene.tags(tagTexts(a))
      scene.set(sceneTargets(a, final), { instant: instant, final: final })
    } else {
      builtLevel = final ? 6 : step
      renderCaption()
    }
    updateStamp()
  }

  // Телефон (≤ 768 px): плашка этапа живёт в шапке «Ваш дом», а не поверх канваса — дом не перекрыт
  var capEl = $('#h3dCap'), houseBar = $('.house__bar'), mqCap = window.matchMedia('(max-width: 768px)')
  function placeCap() {
    var inBar = mqCap.matches && !h3dEl.classList.contains('is-fallback')
    if (inBar && capEl.parentNode !== houseBar) houseBar.insertBefore(capEl, $('#houseState'))
    if (!inBar && capEl.parentNode !== h3dEl) h3dEl.appendChild(capEl)
    houseBar.classList.toggle('has-cap', inBar)
  }
  if (mqCap.addEventListener) mqCap.addEventListener('change', placeCap); else if (mqCap.addListener) mqCap.addListener(placeCap)
  placeCap()

  // Ленивый старт: three.js грузим асинхронно после DOM; без WebGL или при Save-Data — картинка
  function hasWebGL() { return !!window.WebGLRenderingContext }
  function fallback() {
    if (h3dEl.classList.contains('is-fallback')) return
    h3dEl.classList.add('is-fallback')
    if (window.__bcr.onSceneReady) setTimeout(window.__bcr.onSceneReady, 0)
    var pic = document.createElement('picture')
    pic.innerHTML = '<source srcset="assets/img/house-final.webp?v=15" type="image/webp"><img class="h3d__fallback" src="assets/img/house-final.png?v=15" alt="Дом из газобетона под ключ: визуализация" width="1080" height="900" decoding="async">'
    h3dEl.insertBefore(pic, h3dEl.firstChild)
    $('#h3dHint').style.display = 'none'
    placeCap()
    $('#h3dCap').style.display = 'none'   // картинка — готовый дом, подписи этапов к ней не относятся
  }
  // канвас проявляется поверх постера, когда сцена реально нарисовала первый кадр
  var readyDone = false
  function sceneReady() {
    if (readyDone) return
    readyDone = true
    h3dEl.classList.add('is-ready')
    setTimeout(function () { h3dEl.classList.add('is-touched') }, 4000)   // подсказка «покрутить» гаснет через 4 с
    if (window.__bcr.onSceneReady) window.__bcr.onSceneReady()
  }
  function startScene() {
    var save = navigator.connection && navigator.connection.saveData
    if (!hasWebGL() || save || qs.get('nogl')) { fallback(); return }
    var sc = document.createElement('script')
    // версия — та же, что у app.js в index.html: совпадает с preload, файл качается один раз
    sc.src = 'assets/js/scene3d.js' + APP_V
    sc.async = true
    sc.onload = function () {
      try {
        window.__bcrSceneStarted = true   // ранний контекст, если ещё не создан, уже не нужен
        scene = window.BCR3D.createScene(h3dEl, { reduce: reduce, onEvent: onSceneEvent, gl: window.__bcrGL })
        window.__bcr.scene = scene
        updateHouse(true)
        h3dEl.addEventListener('pointerdown', function () { h3dEl.classList.add('is-touched') }, { once: true })
        setTimeout(sceneReady, 8000)   // страховка: сцена старого образца без события ready
      } catch (e) { if (window.console) console.warn('3D off:', e); fallback() }
    }
    sc.onerror = fallback
    document.head.appendChild(sc)
  }
  // app.js подключён с defer, значит DOM уже готов: сцену грузим сразу, асинхронно, не блокируя первый экран
  // сначала браузер рисует квиз (первый экран), потом тяжёлая сцена
  requestAnimationFrame(function () { setTimeout(startScene, 0) })

  /* ---------- Штамп-сводка ---------- */
  var stampEl = $('#stamp')
  function updateStamp() {
    var n = 0
    STEPS.forEach(function (s) {
      var row = $('.stamp__row[data-k="' + s.key + '"]', stampEl)
      var dd = $('dd', row)
      var val = short(s.key)
      if (s.key === 'site' && A.site === 'far' && district.trim()) val += ', ' + district.trim().slice(0, 40)
      var was = dd.textContent
      dd.textContent = val || '—'
      row.classList.toggle('is-on', !!val)
      if (val) n++
      if (val && was !== dd.textContent && hasG && !reduce) {
        window.gsap.fromTo(dd, { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' })
      }
    })
    $('#stampCount').textContent = n
    var st = $('#houseState')
    st.textContent = step >= N ? 'готово' : n ? 'строим' : 'ждём ответов'
    st.classList.toggle('is-done', step >= N)
    var chips = [short('area'), short('base'), short('pack'), short('site'), short('start')].filter(Boolean)
    $('#houseChips').textContent = chips.length ? chips.join(' · ') : ''
  }

  /* ---------- Рендер шагов ---------- */
  var vp = $('#qViewport')
  var card = $('#quizCard')
  var ICO = {
    in: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" class="r"/><circle cx="16" cy="16" r="1.8" class="c"/><rect x="18.5" y="9.5" width="5" height="5" class="m"/></svg>',
    out: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="13" cy="18" r="10" class="r"/><circle cx="13" cy="18" r="1.8" class="c"/><rect x="25" y="3" width="5" height="5" class="m"/></svg>',
    q: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" class="r"/><circle cx="16" cy="16" r="1.8" class="c"/><text x="22" y="12" class="t">?</text></svg>',
  }
  var CHECK = '<span class="tick" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg></span>'

  // неразрывные пробелы: короткое слово не остаётся в конце строки, число не отрывается от единицы, тире не начинает строку
  var NB = '\u00a0'
  function typo(s) {
    return String(s).replace(/(^|[\s(«\u00a0])(в|и|к|с|о|у|а|до|на|от|по|за|из|не|для|или|под|про)\s(?=\S)/gi, '$1$2' + NB)
      .replace(/(^|[\s(«\u00a0])(в|и|к|с|о|у|а|до|на|от|по|за|из|не|для|или|под|про)\s(?=\S)/gi, '$1$2' + NB)
      .replace(/(\d)\s(?=(м²|км|млн|вопрос))/g, '$1' + NB).replace(/\s—/g, NB + '—')
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }

  function stepHTML(i) {
    var s = STEPS[i]
    var h = '<div class="qs" data-step="' + (i + 1) + '">'
    h += '<h2 class="qs__title" id="qTitle">' + esc(typo(s.title)) + '</h2>'
    h += '<p class="qs__hint">' + esc(typo(s.hint)) + '</p>'
    if (s.kind === 'area') {
      h += '<div class="opts opts--area" role="radiogroup" aria-labelledby="qTitle">'
      s.options.forEach(function (o) {
        var on = A[s.key] === o.v
        h += '<button type="button" role="radio" aria-checked="' + on + '" class="opt opt--area' + (on ? ' is-on' : '') + '" data-v="' + o.v + '">' +
          (o.tag ? '<span class="opt__tag">' + o.tag + '</span>' : '') +
          '<span class="opt__big">' + o.big + '<small>м²</small></span><span class="opt__sub">' + o.sub + '</span>' + CHECK + '</button>'
      })
      h += '</div>'
      var on2 = A[s.key] === s.extra.v
      h += '<button type="button" class="opt-link' + (on2 ? ' is-on' : '') + '" data-v="' + s.extra.v + '" aria-pressed="' + on2 + '">' + typo(s.extra.label) +
        '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5.5 15.5 10 11 14.5"/></svg></button>'
    } else {
      h += '<div class="opts' + (s.cols === 2 ? ' opts--2' : '') + '" role="radiogroup" aria-labelledby="qTitle">'
      s.options.forEach(function (o) {
        var on = A[s.key] === o.v
        h += '<button type="button" role="radio" aria-checked="' + on + '" class="opt' + (on ? ' is-on' : '') + (o.ico ? ' opt--ico' : '') + '" data-v="' + o.v + '">' +
          (o.ico ? '<span class="opt__ico">' + ICO[o.ico] + '</span>' : '') +
          '<span class="opt__body"><b>' + esc(typo(o.label)) + '</b>' + (o.sub ? '<span class="opt__sub">' + esc(typo(o.sub)) + '</span>' : '') + '</span>' +
          CHECK + '</button>'
        if (o.v !== 'far') return   // поле района раскрывается сразу под своим вариантом
        h += '<div class="district' + (A.site === 'far' ? ' is-open' : '') + '" id="district">' +
          '<label for="districtIn">Населённый пункт или район <span>необязательно</span></label>' +
          '<input id="districtIn" type="text" maxlength="40" autocomplete="off" placeholder="Например, Режевской район" value="' + esc(district) + '">' +
          '<p>Без улицы и\u00a0номера дома.</p>' +
          '<button type="button" class="btn btn--dark" id="districtNext">Дальше<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5.5 15.5 10 11 14.5"/></svg></button></div>'
      })
      h += '</div>'
    }
    h += '</div>'
    return h
  }

  function message() {
    var lines = ['Здравствуйте. Посчитайте, пожалуйста, дом из газобетона (сайт BC-RISE).']
    var site = short('site') + (A.site === 'far' && district.trim() ? ', ' + district.trim().slice(0, 40) : '')
    lines.push('• Площадь: ' + short('area'))
    lines.push('• Фундамент: ' + short('base'))
    lines.push('• Готовность: ' + short('pack'))
    lines.push('• Участок: ' + site)
    lines.push('• Старт: ' + short('start'))
    if (A.area === 'other') lines.push('Проект, если он есть, пришлю следом.')
    if (A.base === 'geo') lines.push('Отчёт по геологии пришлю следом.')
    if (refLine()) lines.push(refLine())
    var m = lines.join('\n')
    goals.lastMessage = m
    return m
  }

  function finalHTML() {
    var m = message()
    var h = '<div class="qs qs--final" data-step="6">'
    h += '<h2 class="qs__title" id="qTitle">Куда прислать смету?</h2>'
    h += '<p class="final__price">Ориентир: дом 100\u00a0м² под\u00a0ключ\u00a0— от\u00a08\u00a0до\u00a012\u00a0млн\u00a0₽. Ваш вариант посчитаем в\u00a0смете.</p>'
    h += '<div class="final__act">' +
      '<button type="button" class="btn btn--y btn--xl" data-msg="tg"><svg viewBox="0 0 20 20" aria-hidden="true" class="fill"><path d="M17.6 3.2 2.6 9c-.9.4-.9 1.1 0 1.4l3.8 1.2 1.4 4.4c.2.6.4.7.9.3l2.1-1.9 4 3c.7.4 1.2.2 1.4-.7l2.5-11.9c.3-1.1-.4-1.6-1.1-1.3zM7.3 11.4l7.6-4.8-6 5.6-.3 2.7z"/></svg>Отправить в Telegram</button>' +
      '<button type="button" class="btn btn--line btn--xl" data-msg="max">Отправить в MAX</button>' +
      '</div>'
    h += '<a class="final__call" href="' + CFG.TEL + '" data-goal="call_final">Или позвоните: <b>' + CFG.PHONE + '</b></a>'
    h += '<p class="final__pd">Отправляя сообщение, вы\u00a0передаёте ИП\u00a0Власову\u00a0И.\u00a0П. (BC\u2011RISE) ответы и\u00a0данные профиля в\u00a0мессенджере, чтобы мы\u00a0подготовили смету. <a href="privacy.html" target="_blank" rel="noopener">Как\u00a0мы обращаемся с\u00a0данными</a></p>'
    h += '<p class="qs__hint final__hint">Сообщение уже составлено, вот его текст:</p>'
    h += '<div class="bubble" aria-label="Текст сообщения"><span class="bubble__who">Вы → BC-RISE</span><pre>' + esc(typo(m)).replace(/BC-RISE/g, '<span style="white-space:nowrap">BC-RISE</span>') + '</pre></div>'
    h += '<ol class="next"><li><span>1</span>Вы отправляете сообщение</li><li><span>2</span>Если для\u00a0сметы чего-то не\u00a0хватит, мы уточним в\u00a0чате</li><li><span>3</span>Смету присылаем туда\u00a0же</li></ol>'
    h += '<button type="button" class="restart" id="qEdit">Изменить ответы</button><button type="button" class="restart" id="qRestart">Начать заново</button>'
    h += '</div>'
    return h
  }

  /* ---------- Переходы ---------- */
  var busy = false
  var heroEl = $('.hero')
  function chrome() {
    var cur = Math.min(step, N - 1)
    $('#qCount').innerHTML = step >= N ? '<b>Готово</b>' : 'Шаг <b>' + (cur + 1) + '</b> из ' + N
    heroEl.classList.toggle('is-q0', step === 0)   // телефон: до первого ответа сцена ниже, плитки площади на первом экране
    $$('#qProgress li').forEach(function (li, i) {
      li.classList.toggle('is-done', i < step)
      li.classList.toggle('is-cur', i === step)
    })
    $('#qBack').disabled = step === 0
    card.classList.toggle('is-final', step >= N)
  }

  function mount(html, dir) {
    // если прошлый переход не успел убрать старый шаг (быстрые нажатия), убираем хвосты сразу
    while (vp.children.length > 1) vp.removeChild(vp.firstElementChild)
    var oldH = vp.offsetHeight
    var old = vp.firstElementChild
    var wrap = document.createElement('div')
    wrap.className = 'qs-wrap'
    wrap.innerHTML = html
    if (!hasG || reduce || !old) {
      vp.innerHTML = ''
      vp.appendChild(wrap)
      return
    }
    busy = true
    // старый шаг уезжает, новый приезжает; высота вьюпорта тянется плавно
    old.style.position = 'absolute'; old.style.inset = '0 0 auto 0'
    vp.appendChild(wrap)
    var newH = wrap.offsetHeight
    var g = window.gsap
    g.fromTo(vp, { height: oldH }, { height: newH, duration: 0.5, ease: 'power3.inOut', clearProps: 'height' })
    g.to(old, { x: -28 * dir, opacity: 0, duration: 0.28, ease: 'power2.in', onComplete: function () { old.remove() } })
    var items = $$('.qs__title, .final__price, .final__act, .qs__hint, .opt, .opt-link, .bubble, .final__call, .next, .restart', wrap)
    g.fromTo(wrap, { x: 32 * dir, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, delay: 0.12, ease: 'expo.out' })
    g.fromTo(items, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, delay: 0.16, stagger: 0.035, ease: 'expo.out', onComplete: function () { busy = false } })
    setTimeout(function () { busy = false }, 900)
  }

  var advancing = false   // переход на следующий шаг уже запланирован: повторный тап не должен перескочить вопрос
  function go(n, dir) {
    advancing = false
    card.classList.remove('is-wait')
    step = n
    save()
    if (n > 0 && n <= N && dir > 0) goalOnce('quiz_step_' + n)
    chrome()
    mount(step >= N ? finalHTML() : stepHTML(step), dir || 1)
    updateHouse()
    if (step >= N) goalOnce('quiz_finish')
    // на телефоне 3D-дом прилипает под шапкой: держим верх карточки квиза сразу под ним
    var r = card.getBoundingClientRect()
    var mob = window.innerWidth < 960
    var hb = mob ? $('.top').offsetHeight + document.querySelector('.house').offsetHeight + 8 : 90
    if (r.top < hb - 4 || r.top > window.innerHeight * 0.6) {
      var top = window.scrollY + r.top - hb
      // десктоп: прокручиваем не дальше верха карточки дома, иначе сцена уходит под шапку
      if (!mob) top = Math.min(top, window.scrollY + $('.hero__grid').getBoundingClientRect().top - $('.top').offsetHeight - 24)
      window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' })
    }
    var t = $('#qTitle', vp.lastElementChild)
    if (t && n > 0) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }) }
  }

  // квиз не уезжает дальше второго вопроса, пока 3D-сцена не нарисовала первый кадр: картинка должна совпадать с ответами
  var waitId = 0
  function sceneOk() { return h3dEl.classList.contains('is-ready') || h3dEl.classList.contains('is-fallback') }
  function advanceTo(n) {
    if (n < 2 || sceneOk()) { go(n, 1); return }
    card.classList.add('is-wait')
    var id = ++waitId
    var done = function () {
      if (id !== waitId) return
      window.__bcr.onSceneReady = null
      if (!card.classList.contains('is-wait')) return
      card.classList.remove('is-wait')
      if (advancing) go(n, 1)
    }
    window.__bcr.onSceneReady = done
    setTimeout(done, 6000)   // страховка: дальше без сцены, но не дольше 6 с
  }

  // поле района и «Дальше» должны быть видны целиком, но не заезжать под прилипшую сцену
  function showDistrict() {
    var d = $('#district')
    if (!d) return
    var r = d.getBoundingClientRect(), mob = window.innerWidth < 960
    var topLim = mob ? $('.house').getBoundingClientRect().bottom + 8 : $('.top').offsetHeight + 12
    var dy = Math.min(r.bottom + 16 - window.innerHeight, r.top - topLim)
    if (dy > 0) window.scrollBy({ top: dy, behavior: reduce ? 'auto' : 'smooth' })
  }
  // ответы переживают перезагрузку и возврат из мессенджера (только в этой вкладке)
  function save() {
    if (demo || qs.get('test')) return
    try { sessionStorage.setItem('bcr_quiz', JSON.stringify({ a: A, d: district, s: step })) } catch (e) { /* приватный режим */ }
  }

  function choose(v, btn) {
    if (busy || advancing) return
    var s = STEPS[step]
    if (!started) { started = true; goal('quiz_start') }
    A[s.key] = v
    save()
    $$('.opt, .opt-link', vp.lastElementChild).forEach(function (b) {
      var on = b.getAttribute('data-v') === v
      b.classList.toggle('is-on', on)
      if (b.hasAttribute('role')) b.setAttribute('aria-checked', on)
      else b.setAttribute('aria-pressed', on)
    })
    if (btn && hasG && !reduce) window.gsap.fromTo($('.tick', btn) || btn, { scale: 0.4 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' })
    updateStamp()
    if (s.key === 'site') {
      var d = $('#district')
      if (v === 'far') {
        d.classList.add('is-open')
        setTimeout(function () { var i = $('#districtIn'); if (i && window.innerWidth >= 960) i.focus({ preventScroll: true }) }, 250)
        setTimeout(showDistrict, 40)
        return
      }
      d.classList.remove('is-open')
    }
    advancing = true
    setTimeout(function () { if (advancing) advanceTo(step + 1) }, reduce ? 120 : 380)   // «Назад» в этом окне отменяет переход
  }

  vp.addEventListener('click', function (e) {
    var b = e.target.closest('[data-v]')
    if (b) { choose(b.getAttribute('data-v'), b); return }
    if (e.target.closest('#districtNext')) { go(step + 1, 1); return }
    if (e.target.closest('#qEdit')) { go(0, -1); return }   // ответы остаются отмеченными
    if (e.target.closest('#qRestart')) { A = {}; district = ''; go(0, -1) }
  })
  vp.addEventListener('input', function (e) {
    if (e.target.id === 'districtIn') { district = e.target.value; updateStamp(); save() }
  })
  vp.addEventListener('keydown', function (e) {
    var o = e.target.closest && e.target.closest('[role="radio"]'), d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (o && d) {
      var all = $$('[role="radio"]', vp.lastElementChild)
      all[(all.indexOf(o) + d + all.length) % all.length].focus()
      e.preventDefault(); return
    }
    if (e.target.id === 'districtIn' && e.key === 'Enter') { e.preventDefault(); go(step + 1, 1) }
  })
  $('#qBack').addEventListener('click', function () { if (step > 0 && !busy) go(step - 1, -1) })

  /* ---------- Мессенджеры ---------- */
  var toastT
  var SOON = 'Чат ещё подключаем, а\u00a0текст уже скопирован. Пока звоните: ' + CFG.PHONE.replace(/ /g, NB)
  function toast(html) {
    var t = $('#toast')
    t.innerHTML = html
    t.classList.add('is-on')
    clearTimeout(toastT)
    toastT = setTimeout(function () { t.classList.remove('is-on') }, 4200)
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).catch(function () {})
    var ta = document.createElement('textarea')
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'
    document.body.appendChild(ta); ta.select()
    try { document.execCommand('copy') } catch (e) { /* ничего */ }
    ta.remove()
    return Promise.resolve()
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-msg]')
    if (!a) return
    e.preventDefault()
    var m = step >= N ? message() : 'Здравствуйте. Посчитайте, пожалуйста, дом из газобетона (сайт BC-RISE).' + (refLine() ? '\n' + refLine() : '')
    var which = a.getAttribute('data-msg')
    // цель — только если чат реально открывается: клик без адреса заявкой не считаем
    if (which === 'tg' ? CFG.TG_USERNAME : CFG.MAX_LINK) { goal(which === 'tg' ? 'click_tg' : 'click_max'); goalOnce('contact') }
    if (which === 'tg') {
      if (CFG.TG_USERNAME) { window.open('https://t.me/' + encodeURIComponent(CFG.TG_USERNAME) + '?text=' + encodeURIComponent(m), '_blank', 'noopener'); return }
      copy(m); toast(SOON)
    } else {
      copy(m)
      if (CFG.MAX_LINK) { window.open(CFG.MAX_LINK, '_blank', 'noopener'); toast('Текст скопирован. Вставьте его в чат MAX.'); return }
      toast(SOON)
    }
  })
  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-goal]')
    if (g) { goal(g.getAttribute('data-goal')); if (/^call_/.test(g.getAttribute('data-goal'))) goalOnce('contact') }
    var q = e.target.closest('[data-to-quiz]')
    if (q) {
      e.preventDefault()
      var top = $('.hero').getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' })
      setTimeout(function () { $('#quiz').focus({ preventScroll: true }) }, 500)
    }
  })

  /* ---------- Липкая кнопка на телефоне ---------- */
  var dock = $('#dock')
  // показываем, когда карточка квиза целиком ушла вверх, и прячем у финального призыва
  var endEl = $('.end')
  function dockCheck() {
    var q = card.getBoundingClientRect(), e = endEl.getBoundingClientRect()
    var show = q.bottom < 0 && e.top > window.innerHeight
    if (show === dock.classList.contains('is-on')) return
    dock.classList.toggle('is-on', show)
    dock.setAttribute('aria-hidden', !show)
    $$('a', dock).forEach(function (a) { a.tabIndex = show ? 0 : -1 })
  }
  window.addEventListener('scroll', dockCheck, { passive: true })
  window.addEventListener('resize', dockCheck)

  /* ---------- FAQ: плавное раскрытие ---------- */
  $$('.qa').forEach(function (d) {
    var sum = $('summary', d), body = $('.qa__a', d)
    sum.addEventListener('click', function (e) {
      if (!hasG || reduce) return
      e.preventDefault()
      var g = window.gsap
      if (d.open) {
        g.to(body, { height: 0, opacity: 0, duration: 0.3, ease: 'power2.inOut', onComplete: function () { d.open = false; body.style.cssText = '' } })
        d.classList.remove('is-open')
      } else {
        d.open = true
        d.classList.add('is-open')
        g.fromTo(body, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.4, ease: 'power3.out', onComplete: function () { body.style.cssText = '' } })
      }
    })
  })

  /* ---------- Старт ---------- */
  // ?step=N&demo=1 — для скриншотов: заполнить ответы и открыть нужный шаг
  var demo = qs.get('demo')
  if (demo) {
    var preset = { area: qs.get('area') || 'a100', base: qs.get('base') || 'ushp', pack: qs.get('pack') || 'turnkey', site: qs.get('site') || 'near', start: qs.get('start') || 'spring' }
    var upto = Math.max(0, Math.min(N, parseInt(qs.get('step') || '0', 10)))
    STEPS.slice(0, upto).forEach(function (s) { A[s.key] = preset[s.key] })
    step = upto
  }
  // вернулись в эту вкладку: ответы и шаг на месте
  if (!demo && !qs.get('test')) {
    try {
      var sv = JSON.parse(sessionStorage.getItem('bcr_quiz') || 'null')
      if (sv && sv.a) {
        STEPS.forEach(function (s, i) { if (opt(i, sv.a[s.key])) A[s.key] = sv.a[s.key] })
        district = String(sv.d || '').slice(0, 40)
        var filled = 0
        while (filled < N && A[STEPS[filled].key]) filled++
        step = Math.max(0, Math.min(filled, sv.s | 0))
        started = filled > 0
      }
    } catch (e) { /* приватный режим */ }
  }
  // ?test=1 — хук для тест-харнесса (_screens/combos.py): мгновенно выставить ответы и шаг
  if (qs.get('test')) {
    goals.applyTest = function (ans, toStep) {
      A = {}; Object.keys(ans).forEach(function (k) { A[k] = ans[k] })
      step = toStep
      chrome()
      vp.innerHTML = ''
      var w = document.createElement('div'); w.className = 'qs-wrap'
      w.innerHTML = step >= N ? finalHTML() : stepHTML(step)
      vp.appendChild(w)
      updateHouse(true)
    }
  }
  chrome()
  vp.innerHTML = ''
  var w0 = document.createElement('div')
  w0.className = 'qs-wrap'
  w0.innerHTML = step >= N ? finalHTML() : stepHTML(step)
  vp.appendChild(w0)
  updateHouse(true)
  document.documentElement.classList.add('js')

  /* ---------- Метрика: только с номером счётчика и после согласия ---------- */
  function startYM() {
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments) }
    window.ym.l = Date.now()
    var s = document.createElement('script')
    s.async = true; s.src = 'https://mc.yandex.ru/metrika/tag.js'
    document.head.appendChild(s)
    window.ym(CFG.METRIKA_ID, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true })
    goals.goals.forEach(function (n) { window.ym(CFG.METRIKA_ID, 'reachGoal', n) })   // что случилось до согласия
  }
  if (CFG.METRIKA_ID) {
    var ck = null
    try { ck = localStorage.getItem('bcr_cookie') } catch (e) { /* приватный режим */ }
    if (ck === 'yes') startYM()
    else if (ck !== 'no') {
      var bar = document.createElement('div')
      bar.className = 'cookie'
      bar.innerHTML = '<p>Считаем посещения через Яндекс Метрику, она использует cookies. <a href="privacy.html">Подробнее</a></p><button type="button" class="btn btn--y" data-ck="yes">Хорошо</button><button type="button" class="btn btn--line" data-ck="no">Не\u00a0нужно</button>'
      bar.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ck]')
        if (!b) return
        try { localStorage.setItem('bcr_cookie', b.getAttribute('data-ck')) } catch (er) { /* приватный режим */ }
        if (b.getAttribute('data-ck') === 'yes') startYM()
        bar.remove()
      })
      document.body.appendChild(bar)
    }
  }
})()
