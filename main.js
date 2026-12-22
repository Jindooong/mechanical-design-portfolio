'use strict';

// Each scene uses the same start time in both languages.
const projects = [
  {
    id: 'infantry',
    duration: '00:10',
    zh: {
      name: '步兵机器人',
      category: 'RoboMaster 机甲大师赛',
      summary: '移动灵活，火力输出担当',
      photo: '赛场上的 3 号步兵机器人',
      description: [
        '这台 3 号步兵机器人是郑州大学 RoboMaster 战队的地面机动平台。操作手通过车载摄像头观察赛场，以第一人称视角操控机器人。',
        '视频展示了步兵机器人旋转时的稳定性。底盘和云台可以各自转动，底盘旋转时，顶部云台始终朝向同一侧。比赛中，操作手因此可以在底盘旋转躲避攻击时，持续攻击同一目标。',
      ],
    },
    en: {
      name: 'Standard Robot',
      category: 'RoboMaster',
      summary: 'Mobile firepower that stays on target.',
      photo: 'Zhengzhou University’s No. 3 robot in the RoboMaster arena',
      description: [
        'No. 3 is a ground robot built by Zhengzhou University’s RoboMaster team. The operator steers it using a live video feed from the onboard camera, which provides a first-person view of the arena.',
        'The chassis and gimbal rotate independently. In the video, the gimbal stays pointed in one direction as the chassis spins beneath it. During a match, the operator can spin the chassis to dodge incoming shots while continuing to fire at the same target.',
      ],
    },
    scenes: [{ start: 0, zh: '旋转稳定性演示', en: 'Gimbal stabilization' }],
  },
  {
    id: 'engineer',
    duration: '00:20',
    zh: {
      name: '工程机器人',
      category: 'RoboMaster 机甲大师赛',
      summary: '最强辅助，精通救援补给',
      photo: '队员在现场调试工程机器人',
      description: [
        '工程机器人在赛场上承担支援角色，为步兵机器人和英雄机器人补给弹药，并将阵亡的机器人牵引至复活点。视频展示了工程机器人的牵引能力。',
      ],
    },
    en: {
      name: 'Engineer Robot',
      category: 'RoboMaster',
      summary: 'The team’s rescue and resupply specialist.',
      photo: 'A team member adjusting the Engineer Robot at the competition',
      description: [
        'The Engineer Robot supplies Standard and Hero robots with ammunition and tows disabled robots back to the respawn point. The video shows the towing mechanism in action.',
      ],
    },
    scenes: [{ start: 0, zh: '机器人救援演示', en: 'Towing a disabled robot' }],
  },
  {
    id: 'formula',
    duration: '00:37',
    zh: {
      name: '大学生方程式赛车',
      category: 'FSEC 中国大学生电动方程式大赛',
      summary: '纯电驱动，车辆结构与赛道考验',
      photo: '郑州大学电动方程式车队与 26 号赛车合影',
      description: [
        '26 号赛车是郑州大学车队为 2016 年中国大学生电动方程式大赛打造的纯电动赛车。车队凭这辆赛车在上海国际赛车场获得全国三等奖。',
      ],
    },
    en: {
      name: 'Formula Student Race Car',
      category: 'Formula Student Electric China',
      summary: 'An electric powertrain and chassis tested on the track.',
      photo: 'Zhengzhou University’s Formula Student team with car No. 26',
      description: [
        'Zhengzhou University’s team built the all-electric No. 26 race car for the 2016 Formula Student Electric China competition. The team earned Third Prize at the national event, held at Shanghai International Circuit.',
      ],
    },
    scenes: [
      { start: 0, zh: '发车准备', en: 'Preparing to start' },
      { start: 13.2, zh: '道路试跑', en: 'Road test' },
    ],
  },
  {
    id: 'balance',
    duration: '01:07',
    zh: {
      name: '全向移动平衡车',
      category: 'iCAN 国际大学生创新创业大赛',
      summary: '四轮排成一线，在狭小空间中的平衡移动',
      photo: '采用四轮共线布局的全向移动平衡车',
      description: [
        '四个麦克纳姆轮共线分布，让机器人既能纵向移动，也能横向移动，在空间受限的场景中仍然游刃有余。',
      ],
    },
    en: {
      name: 'Omnidirectional Self‑Balancing Robot',
      category: 'iCAN Innovation Competition',
      summary: 'Four wheels in a row. Steady in tight spaces.',
      photo: 'Self-balancing robot with four Mecanum wheels in a single row',
      description: [
        'The robot balances on four Mecanum wheels arranged in a single row. It can move forward, backward, or sideways without turning, making it easy to maneuver in tight spaces.',
      ],
    },
    scenes: [
      { start: 0, zh: '动态平衡', en: 'Maintaining balance' },
      { start: 8.6, zh: '静态展示', en: 'Robot at rest' },
      { start: 39.7, zh: '运动展示', en: 'Robot in motion' },
      { start: 60.5, zh: '直线前行', en: 'Moving forward' },
      { start: 63, zh: '横向前行', en: 'Moving sideways' },
      { start: 65.3, zh: '斜向行走', en: 'Moving diagonally' },
    ],
  },
];

const phrases = {
  zh: {
    queue: '演示列表',
    pause: '暂停',
    resume: '播放',
    replay: '重新播放',
    speed: '播放速度',
    seek: '播放进度',
    volume: '音量',
    mute: '静音',
    unmute: '取消静音',
    minimize: '退出全屏播放',
    maximize: '全屏播放',
    failed: '视频加载失败，请重新打开。',
    language: '语言',
    enter: '全屏展示',
    exit: '退出全屏',
    photo: '查看完整照片',
    movie: '演示视频',
    description: document.querySelector('meta[name="description"]').content,
  },
  en: {
    queue: 'Playlist',
    pause: 'Pause',
    resume: 'Play',
    replay: 'Replay',
    speed: 'Playback speed',
    seek: 'Playback position',
    volume: 'Volume',
    mute: 'Mute',
    unmute: 'Unmute',
    minimize: 'Exit full screen',
    maximize: 'Enter full screen',
    failed: 'The video couldn’t load. Close the player and try again.',
    brand: 'Mechanical Design Portfolio',
    nav: 'Main navigation',
    projects: 'Projects',
    about: 'About me',
    featured: 'Featured projects',
    select: 'Select a project',
    watch: 'Play demo',
    more: 'Details',
    prevProject: 'Previous project',
    nextProject: 'Next project',
    closeDetails: 'Close project details',
    closePreview: 'Close viewer',
    prev: 'Previous photo',
    next: 'Next photo',
    top: 'Back to top',
    language: 'Language',
    enter: 'Enter full screen',
    exit: 'Exit full screen',
    photo: 'View full-size photo',
    movie: 'Demo video',
    bio: 'I studied mechanical engineering at Zhengzhou University before pursuing a master’s degree in the School of Artificial Intelligence and Automation at Huazhong University of Science and Technology. As an undergraduate, I handled mechanical design for our RoboMaster team and helped develop an electric Formula Student race car. I also led the design of an omnidirectional self-balancing robot. My research now focuses on AI algorithms. I’m especially interested in embodied AI and',
    interest: 'AI for Engineering.',
    description:
      'Explore the designs, photos, and demo videos of two RoboMaster robots, an electric Formula Student race car, and an omnidirectional self-balancing robot.',
  },
};
const textNodes = document.querySelectorAll('[data-text]');
const labels = document.querySelectorAll('[data-label]');
textNodes.forEach(
  (el) => (phrases.zh[el.dataset.text] = el.textContent.trim().replace(/\s+/g, ' ')),
);
labels.forEach((el) => (phrases.zh[el.dataset.label] = el.getAttribute('aria-label')));

let language = 'zh';
try {
  if (localStorage.getItem('mechanical-portfolio.locale') === 'en') language = 'en';
} catch {
  /* Local files may have storage disabled. */
}
const t = (key) => phrases[language][key];
function projectAt(index) {
  const project = projects[index];
  return { ...project, ...project[language] };
}

const asset = (path) => 'assets/' + path + (path.endsWith('.mp4') ? '?v=2' : '');
const $ = (selector) => document.querySelector(selector);
const hero = $('.hero');
const info = $('#info');
const viewer = $('#viewer');
const media = $('.media');
const number = (n) => String(n).padStart(2, '0');
function setIcon(button, name) {
  button.querySelector('use').setAttribute('href', '#' + name);
}
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let previewIndex = 0;

// Create the cards and playlist once. Language changes only update their text.
const queue = $('.queue-items');
const cards = [];
const steps = [];
$('#total').textContent = number(projects.length);
projects.forEach(({ id, duration }, i) => {
  const src = asset(id + '.jpg');
  if (i > 0) {
    const image = new Image();
    image.src = src;
    image.alt = '';
    $('.backdrop').append(image);
  }
  const card = $('#card-template').content.firstElementChild.cloneNode(true);
  card.querySelector('img').src = src;
  card.querySelector('.project').onclick = () => {
    selectProject(i);
    $('#works').scrollIntoView();
  };
  const play = card.querySelector('.time');
  play.append(duration);
  play.onclick = () => showPreview('video', i);
  card.querySelector('.quick').onclick = () => openDetails(i);
  $('.projects').append(card);
  cards.push(card);
  const step = document.createElement('button');
  step.type = 'button';
  step.onclick = () => selectProject(i);
  $('.steps').append(step);
  steps.push(step);
  const entry = $('#queue-template').content.firstElementChild.cloneNode(true);
  entry.querySelector('img').src = src;
  entry.querySelector('.queue-copy span').textContent = duration;
  entry.onclick = () => (i === previewIndex ? togglePlayback() : showPreview('video', i));
  queue.append(entry);
});

function selectProject(index, animate = true) {
  current = (index + projects.length) % projects.length;
  const item = projectAt(current);
  document
    .querySelectorAll('.backdrop img')
    .forEach((img, i) => img.classList.toggle('current', i === current));
  cards.forEach((card, i) =>
    card.querySelector('.project').setAttribute('aria-pressed', String(i === current)),
  );
  $('#count').textContent = number(current + 1);
  steps.forEach((step, i) => step.setAttribute('aria-pressed', String(i === current)));
  hero.dataset.project = item.id;
  $('#category').textContent = item.category;
  $('h1').textContent = item.name;
  $('h1').classList.toggle('long', item.name.length >= 8);
  $('#summary').textContent = item.summary;
  if (animate && !reduceMotion.matches)
    $('.identity').animate(
      [
        { opacity: 0.4, transform: 'translateY(6px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 330, easing: 'ease-out' },
    );
}
$('.hero .previous').onclick = () => selectProject(current - 1);
$('.hero .following').onclick = () => selectProject(current + 1);
$('#watch').onclick = () => showPreview('video', current);
// Project details
let detailIndex = 0;
$('#details').onclick = () => openDetails(current);
$('.info-inner > button').onclick = () => showPreview('photo', detailIndex);
$('.writeup .pill').onclick = () => showPreview('video', detailIndex);

function openDetails(i) {
  detailIndex = i;
  renderDetails();
  info.showModal();
  info.scrollTop = 0;
}

function renderDetails() {
  const item = projectAt(detailIndex);
  const photo = $('.info-inner img');
  photo.src = asset(item.id + '.jpg');
  photo.alt = item.photo;
  $('.info-inner > button').setAttribute('aria-label', t('photo'));
  $('.writeup .event').textContent = item.category;
  $('#info-title').textContent = item.name;
  $('.description').replaceChildren(
    ...item.description.map((text) => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      return paragraph;
    }),
  );
}

// Video playback and playlist
const screenPanel = $('.screen');
const seek = $('#seek');
const speed = $('#speed');
const volume = $('#volume');
const mute = $('#mute');
let lastVolume = volume.valueAsNumber;
let soundMuted = false;
let film = null;
let ownFullscreen = false;
let hideTimer;
const clockTime = (value) => number(Math.floor(value / 60)) + ':' + number(Math.floor(value % 60));
const label = (el, name) => {
  el.title = name;
  el.setAttribute('aria-label', name);
};
function updateViewerText() {
  const item = projectAt(previewIndex);
  $('#viewer-title').textContent = film ? item.name : item.photo;
  $('#movie-category').textContent = item.category;
  if (!film) {
    if (media.firstChild) media.firstChild.alt = item.photo;
    return;
  }
  film.setAttribute('aria-label', item.name + ' · ' + t('movie'));
  updateVolume();
  $('.queue-heading h3').textContent = t('queue');
  $('.queue-heading span').textContent = number(previewIndex + 1) + ' / ' + number(projects.length);
  [...queue.children].forEach((btn, i) => {
    btn.querySelector('strong').textContent = projectAt(i).name;
    btn.setAttribute('aria-current', String(i === previewIndex));
  });
  label($('.skip.back'), t('prevProject'));
  label($('.skip.forward'), t('nextProject'));
  label(speed, t('speed'));
  label(seek, t('seek'));
  updateTheaterButton();
  updateState();
}

function updateTime() {
  if (!film) return;
  const position = film.currentTime;
  const duration = Number.isFinite(film.duration) ? film.duration : 0;
  seek.max = duration || 1;
  seek.value = position;
  seek.style.setProperty('--percent', (duration ? (100 * position) / duration : 0) + '%');
  const item = projects[previewIndex];
  const total = duration ? clockTime(duration) : item.duration;
  const elapsed = clockTime(position);
  if ($('#elapsed').textContent !== elapsed || $('#duration').textContent !== total) {
    $('#elapsed').textContent = elapsed;
    $('#duration').textContent = total;
  }
  seek.setAttribute('aria-valuetext', elapsed + ' / ' + total);
  const scene = film.error
    ? t('failed')
    : (item.scenes.findLast(({ start }) => position >= start)?.[language] ?? '');
  if ($('#caption').textContent !== scene) $('#caption').textContent = scene;
}

function updateState() {
  if (!film) return;
  const playing = !film.paused && !film.ended;
  const action = t(film.ended ? 'replay' : playing ? 'pause' : 'resume');
  viewer.classList.toggle('playing', playing);
  setIcon($('#toggle'), film.ended ? 'again' : playing ? 'pause' : 'play');
  label($('#toggle'), action);
  [...queue.children].forEach((btn, i) => {
    const item = projectAt(i);
    const command = i === previewIndex ? action : t('watch');
    btn.setAttribute('aria-label', item.name + ' ' + item.duration + ' · ' + command);
  });
  wakeControls();
  updateTime();
}

function playVideo(video) {
  video.play().catch(() => {
    if (video === film) updateState();
  });
}

function togglePlayback() {
  if (!film) return;
  if (film.paused || film.ended) {
    if (film.ended) film.currentTime = 0;
    playVideo(film);
  } else film.pause();
}

function updateTheaterButton() {
  const large = viewer.classList.contains('theater');
  setIcon($('#theater'), large ? 'collapse' : 'expand');
  label($('#theater'), t(large ? 'minimize' : 'maximize'));
}

// Keep the last audible level when muting or switching projects.
function updateVolume() {
  if (!film) return;
  const level = soundMuted ? 0 : lastVolume;
  film.volume = level / 100;
  film.muted = soundMuted;
  volume.valueAsNumber = level;
  volume.style.setProperty('--percent', level + '%');
  volume.setAttribute('aria-valuetext', level + '%');
  label(volume, t('volume'));
  label(mute, t(soundMuted ? 'unmute' : 'mute'));
  setIcon(mute, soundMuted ? 'sound-off' : 'sound-on');
  wakeControls();
}

volume.oninput = () => {
  soundMuted = volume.valueAsNumber === 0;
  if (!soundMuted) lastVolume = volume.valueAsNumber;
  updateVolume();
};
mute.onclick = () => {
  soundMuted = !soundMuted;
  updateVolume();
};

function wakeControls() {
  clearTimeout(hideTimer);
  viewer.classList.remove('idle');
  if (viewer.classList.contains('theater') && film && !film.paused) {
    hideTimer = setTimeout(() => {
      if (
        !(matchMedia('(hover:hover)').matches && screenPanel.querySelector('.transport:hover')) &&
        !speed.matches(':focus') &&
        !volume.matches(':active, :focus-visible')
      )
        viewer.classList.add('idle');
    }, 2200);
  }
}

function exitTheater() {
  viewer.classList.remove('theater', 'idle');
  if (ownFullscreen && document.fullscreenElement) document.exitFullscreen().catch(() => {});
  ownFullscreen = false;
  updateTheaterButton();
}
async function toggleTheater() {
  if (!film) return;
  if (viewer.classList.contains('theater')) return exitTheater();
  viewer.classList.add('theater');
  updateTheaterButton();
  wakeControls();
  if (!document.fullscreenElement && document.fullscreenEnabled) {
    try {
      await document.documentElement.requestFullscreen();
      ownFullscreen = true;
      if (!viewer.classList.contains('theater')) exitTheater();
    } catch {
      /* Viewport mode works without the Fullscreen API. */
    }
  }
}
document.addEventListener('fullscreenchange', () => {
  if (ownFullscreen && !document.fullscreenElement) exitTheater();
});
viewer.addEventListener('cancel', (event) => {
  if (viewer.classList.contains('theater')) {
    event.preventDefault();
    exitTheater();
  }
});
viewer.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse') wakeControls();
});
media.addEventListener('click', (event) => {
  if (event.target === media && viewer.dataset.kind === 'video') {
    event.stopImmediatePropagation();
    wakeControls();
  }
});
viewer.addEventListener('focusin', wakeControls);
$('#theater').onclick = toggleTheater;
$('#toggle').onclick = togglePlayback;
$('.skip.back').onclick = () => showPreview('video', previewIndex - 1);
$('.skip.forward').onclick = () => showPreview('video', previewIndex + 1);
seek.oninput = () => {
  if (film && Number.isFinite(film.duration)) {
    film.currentTime = Number(seek.value);
    updateTime();
    wakeControls();
  }
};
speed.onchange = () => {
  if (film) film.playbackRate = Number(speed.value);
  $('.rate span').textContent = speed.value + '×';
  speed.blur();
  wakeControls();
};
function clearMedia() {
  clearTimeout(hideTimer);
  if (film) {
    const old = film;
    film = null;
    old.pause();
    old.removeAttribute('src');
    old.load();
  }
  media.replaceChildren();
}

function showPreview(kind, index) {
  previewIndex = (index + projects.length) % projects.length;
  const item = projects[previewIndex];
  clearMedia();
  viewer.dataset.kind = kind;
  viewer.dataset.project = item.id;
  $('.viewer-controls span').textContent =
    number(previewIndex + 1) + ' / ' + number(projects.length);
  if (kind === 'video') {
    viewer.style.setProperty('--cover', 'url("' + asset(item.id + '.jpg') + '")');
    const frame = document.createElement('div');
    frame.className = 'footage';
    const video = document.createElement('video');
    film = video;
    video.playsInline = true;
    video.defaultPlaybackRate = video.playbackRate = Number(speed.value);
    video.src = asset(item.id + '.mp4');
    frame.append(video);
    media.append(frame);
    for (const event of ['pause', 'play', 'ended', 'error', 'loadedmetadata']) {
      video.addEventListener(event, () => {
        if (film === video) updateState();
      });
    }
    video.addEventListener('timeupdate', () => {
      if (film === video) updateTime();
    });
    video.onclick = () => {
      if (viewer.classList.contains('idle')) return wakeControls();
      togglePlayback();
    };
    video.ondblclick = toggleTheater;
    video.addEventListener('contextmenu', wakeControls);
  } else {
    const img = new Image();
    img.src = asset(item.id + '.jpg');
    media.append(img);
  }
  updateViewerText();
  if (!viewer.open) viewer.showModal();
  if (film) playVideo(film);
}
viewer.addEventListener('close', () => {
  if (viewer.open) return;
  clearMedia();
  exitTheater();
  viewer.style.removeProperty('--cover');
});
$('#viewer .previous').onclick = () => showPreview(viewer.dataset.kind, previewIndex - 1);
$('#viewer .following').onclick = () => showPreview(viewer.dataset.kind, previewIndex + 1);

for (const dialog of [info, viewer]) {
  dialog.querySelector('.dismiss').onclick = () => dialog.close();
  dialog.addEventListener('click', (e) => {
    if (e.target === media || e.target === dialog) dialog.close();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.altKey || e.metaKey || e.ctrlKey || e.target.tagName === 'VIDEO') return;
  if (e.code === 'Space' && e.target.closest('button')) return;
  if (viewer.open && viewer.dataset.kind === 'video') {
    if (e.target.matches('input, select')) return;
    if (e.code === 'Space' || e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (!e.repeat) togglePlayback();
      return;
    }
    if (e.key.toLowerCase() === 'f' && !e.repeat) return toggleTheater();
  }
  const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  if (!step) return;
  if (viewer.open) showPreview(viewer.dataset.kind, previewIndex + step);
  else if (!info.open && hero.getBoundingClientRect().bottom > 160) selectProject(current + step);
});
// Keyboard and touch navigation share the same project order.
function swipe(element, move) {
  let start;
  element.addEventListener(
    'touchstart',
    (e) => {
      start = e.touches.length === 1 && !e.target.closest('button') ? e.touches[0] : null;
    },
    { passive: true },
  );
  element.addEventListener(
    'touchend',
    (e) => {
      if (!start || window.visualViewport?.scale > 1) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.8) move(dx < 0 ? 1 : -1);
      start = null;
    },
    { passive: true },
  );
}
swipe(hero, (step) => selectProject(current + step));
swipe(media, (step) => showPreview(viewer.dataset.kind, previewIndex + step));

// Page navigation, full screen and language preferences
const full = $('.fullscreen');
if (document.fullscreenEnabled) {
  full.hidden = false;
  full.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      full.hidden = true;
    }
  };
  document.addEventListener('fullscreenchange', updateFullScreen);
}
const links = [...document.querySelectorAll('nav a')];
function updateNav() {
  const canScroll = document.documentElement.scrollHeight > innerHeight + 2;
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const active = (canScroll ? atEnd : location.hash === '#about') ? 1 : 0;
  links.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNav, { passive: true });
window.addEventListener('resize', updateNav);
window.addEventListener('hashchange', updateNav);

function updateFullScreen() {
  const active = !!document.fullscreenElement;
  setIcon(full, active ? 'collapse' : 'expand');
  full.title = t(active ? 'exit' : 'enter');
  full.setAttribute('aria-label', full.title);
}

function setLanguage(lang, remember = true) {
  const keepBottom =
    window.scrollY > 0 && window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  language = lang;
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  document.title = t('brand');
  $('meta[name="description"]').content = t('description');
  if (remember) {
    try {
      localStorage.setItem('mechanical-portfolio.locale', lang);
    } catch {
      /* Optional preference. */
    }
  }
  textNodes.forEach((el) => (el.textContent = t(el.dataset.text)));
  labels.forEach((el) => el.setAttribute('aria-label', t(el.dataset.label)));
  document
    .querySelectorAll('.language')
    .forEach((el) => el.setAttribute('aria-label', t('language')));
  document
    .querySelectorAll('[data-lang]')
    .forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.lang === lang)));
  cards.forEach((card, i) => {
    const item = projectAt(i);
    card.querySelector('strong').textContent = item.name;
    card.querySelector('.project').setAttribute('aria-label', item.name);
    card
      .querySelector('.time')
      .setAttribute('aria-label', t('watch') + ' · ' + item.name + ' ' + item.duration);
    card.querySelector('.quick').setAttribute('aria-label', t('more') + ' · ' + item.name);
    steps[i].setAttribute('aria-label', item.name);
  });
  updateFullScreen();
  selectProject(current, false);
  if (info.open) renderDetails();
  if (viewer.open) updateViewerText();
  if (keepBottom)
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
  updateNav();
}
const switcher = $('.language');
$('.viewer-head').insertBefore(switcher.cloneNode(true), $('#viewer .dismiss'));
$('#info').insertBefore(switcher.cloneNode(true), $('.info-inner'));
document.querySelectorAll('[data-lang]').forEach((button) => {
  button.onclick = () => {
    if (language !== button.dataset.lang) setLanguage(button.dataset.lang);
  };
});
setLanguage(language, false);
