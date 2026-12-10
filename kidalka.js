(() => {
  const canvas = document.getElementById('space-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let staticStars = [];
  let plasmaStreaks = [];
  let time = 0;

  function resize() {
    width = canvas.width = window.innerWidth || document.documentElement.clientWidth || 800;
    height = canvas.height = window.innerHeight || document.documentElement.clientHeight || 600;
    initStaticStars();
    initPlasmaStreaks();
  }

  function initStaticStars() {
    const count = Math.min(480, Math.floor((width * height) / 4000));
    const starColors = [
      '255, 255, 255',
      '215, 230, 255',
      '255, 232, 198',
      '175, 205, 255'
    ];

    staticStars = [];
    for (let i = 0; i < count; i++) {
      const mag = Math.random();
      const radius = mag > 0.94 ? Math.random() * 1.05 + 0.85 : Math.random() * 0.72 + 0.2;
      const alpha = mag > 0.92 ? Math.random() * 0.35 + 0.52 : Math.random() * 0.32 + 0.07;

      staticStars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius,
        rgb: starColors[Math.floor(Math.random() * starColors.length)],
        alpha
      });
    }
  }

  function initPlasmaStreaks() {
    plasmaStreaks = [];
    const r = Math.max(8, Math.min(width, height) * 0.015);
    const count = 55;

    for (let i = 0; i < count; i++) {
      const t = Math.random();
      const rx = r * (1.22 + t * 2.15);
      const ry = rx * 0.22;
      const angle = Math.random() * Math.PI * 2;
      const arcSpan = (1 - t * 0.55) * 0.45 + 0.14;
      const speed = (0.003 + (1 - t) * 0.007) * (0.9 + Math.random() * 0.25);

      plasmaStreaks.push({
        rx,
        ry,
        angle,
        arcSpan,
        speed,
        lineWidth: (1 - t * 0.65) * 0.8 + 0.2,
        alpha: (1 - t * 0.6) * 0.5 + 0.1,
        t
      });
    }
  }

  resize();
  window.addEventListener('resize', resize);

  function drawDistantBlackHole(cx, cy, r) {
    const tilt = -0.22;

    ctx.save();
    ctx.translate(cx, cy);

    const ambientGlow = ctx.createRadialGradient(0, 0, r * 0.4, 0, 0, r * 5.2);
    ambientGlow.addColorStop(0, 'rgba(255, 185, 105, 0.2)');
    ambientGlow.addColorStop(0.35, 'rgba(195, 110, 50, 0.06)');
    ambientGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = ambientGlow;
    ctx.beginPath();
    ctx.arc(0, 0, r * 5.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.rotate(tilt);

    const lensGrad = ctx.createRadialGradient(0, 0, r * 0.92, 0, 0, r * 1.65);
    lensGrad.addColorStop(0, 'rgba(255, 246, 225, 0.95)');
    lensGrad.addColorStop(0.28, 'rgba(255, 175, 85, 0.65)');
    lensGrad.addColorStop(0.65, 'rgba(185, 85, 35, 0.2)');
    lensGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.strokeStyle = lensGrad;
    ctx.lineWidth = r * 0.38;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.16, r * 1.24, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.rect(-r * 4, -r * 3.5, r * 8, r * 3.5);
    ctx.clip();

    const backDisk = ctx.createRadialGradient(0, 0, r * 0.95, 0, 0, r * 3.5);
    backDisk.addColorStop(0, 'rgba(255, 248, 232, 0.9)');
    backDisk.addColorStop(0.25, 'rgba(255, 180, 95, 0.65)');
    backDisk.addColorStop(0.6, 'rgba(195, 85, 35, 0.25)');
    backDisk.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.save();
    ctx.scale(1, 0.22);
    ctx.fillStyle = backDisk;
    ctx.beginPath();
    ctx.arc(0, 0, r * 3.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore();

    for (const s of plasmaStreaks) {
      s.angle += s.speed;

      const dopplerBoost = 0.72 + 0.45 * (-Math.cos(s.angle));
      const alpha = Math.min(0.95, s.alpha * dopplerBoost);

      const color =
        s.t < 0.25
          ? `rgba(255, 247, 228, ${alpha.toFixed(3)})`
          : s.t < 0.65
          ? `rgba(255, 172, 82, ${alpha.toFixed(3)})`
          : `rgba(210, 95, 42, ${(alpha * 0.7).toFixed(3)})`;

      ctx.strokeStyle = color;
      ctx.lineWidth = s.lineWidth;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.ellipse(0, 0, s.rx, s.ry, 0, s.angle, s.angle + s.arcSpan);
      ctx.stroke();
    }

    ctx.restore();

    const shadowGrad = ctx.createRadialGradient(0, 0, r * 0.82, 0, 0, r * 1.06);
    shadowGrad.addColorStop(0, '#000000');
    shadowGrad.addColorStop(0.82, '#000000');
    shadowGrad.addColorStop(0.95, 'rgba(255, 245, 225, 0.95)');
    shadowGrad.addColorStop(1, 'rgba(255, 185, 105, 0.25)');

    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.06, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.rotate(tilt);

    ctx.save();
    ctx.beginPath();
    ctx.rect(-r * 4, 0, r * 8, r * 3.5);
    ctx.clip();

    const frontGrad = ctx.createLinearGradient(-r * 3.4, 0, r * 3.4, 0);
    frontGrad.addColorStop(0, 'rgba(255, 175, 90, 0.12)');
    frontGrad.addColorStop(0.25, 'rgba(255, 246, 224, 0.95)');
    frontGrad.addColorStop(0.55, 'rgba(255, 165, 75, 0.65)');
    frontGrad.addColorStop(0.85, 'rgba(180, 75, 30, 0.25)');
    frontGrad.addColorStop(1, 'rgba(120, 45, 15, 0)');

    ctx.save();
    ctx.scale(1, 0.22);
    ctx.strokeStyle = frontGrad;
    ctx.lineWidth = r * 1.65;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, r * 2.15, 0, Math.PI);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
    ctx.restore();

    ctx.restore();
  }

  function render() {
    time += 1;

    const bgGrad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.5,
      10,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.85
    );
    bgGrad.addColorStop(0, '#04060b');
    bgGrad.addColorStop(0.6, '#020306');
    bgGrad.addColorStop(1, '#000001');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    for (const star of staticStars) {
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${star.rgb}, ${star.alpha.toFixed(3)})`;
      ctx.fill();
    }

    const holeX = width * 0.5;
    const holeY = height * 0.5;
    const holeR = Math.max(8, Math.min(width, height) * 0.015);

    drawDistantBlackHole(holeX, holeY, holeR);

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);

  const sectionsData = {
    signs: {
      title: 'Знаки',
      text: 'В будущих обновлениях'
    },
    story: {
      title: 'Сюжет',
      text: 'В будущих обновлениях'
    }
  };

  const charactersData = {
    thrower: {
      title: 'Кидатель',
      image: '',
      paragraphs: [
        'Кидатель — настоящее имя Бенджамин. Родился около тысячи лет назад вместе с Уильямом, но был поражён маской, созданной Кузнецом. Но даже так они не потеряли свои братские связи. Способности: световая скорость, способности треугольника, кружка и квадратика.'
      ]
    },
    galaxy: {
      title: 'Галактик',
      image: '',
      paragraphs: [
        'Галактик — настоящее имя Уильям. Родился в основной вселенной около тысячи лет назад, но космическая смесь «ГАЛАКТИК» появилась около 340 млн лет назад. Никто не знает, почему Галактик выбрал Уильяма, но для него это тело подошло идеально, и теперь они сосуществуют в мире и лёгкости :))))'
      ]
    },
    'galaxy-s': {
      title: 'Галактик S',
      image: '',
      paragraphs: [
        'Галактик S — усиленная версия Галактика из параллельной вселенной, ради призыва которого погибла вся семья Галактика, кроме Кидателя и ....., в кровавом ритуале. По факту Галактик S — это тот же Уильям, только из альтернативной реальности, где он развил силу до предела.'
      ]
    },
    auf: {
      title: 'АУФ',
      image: '',
      paragraphs: [
        'АУФ — боевой волк, который может своими когтями разорвать существо вплоть до секстиллиона раз больше его самого. Погиб в бою с Мистером Вселенной.'
      ]
    },
    'mr-universe': {
      title: 'Мистер Вселенная',
      image: '',
      paragraphs: [
        'Мистер Вселенная — это прадед Галактика, который отрёкся от семьи ради вечных поисков Артефакта сотворения, но в итоге начал подчиняться Главному злодею. В детстве он просто так захотел сражаться без мухлежа, но проиграл и окончательно умер в 4 главе 5 части, забрав с собой АУФа и Пепла.'
      ]
    },
    'main-villain': {
      title: 'Главный злодей',
      image: '',
      questionPhoto: true,
      rollingError404: true,
      paragraphs: [
        '??????????'
      ]
    },
    clockmaker: {
      title: 'Часовщик',
      image: 'clocks.jpg',
      paragraphs: [
        'Часовщик (настоящее имя ДеИвОр) родился человеком в 725 году н.э. на планете zxop-60218. С детства увлекался часами: уже в 2 года умел собирать и разбирать механические часы, а в 3 научился понимать время по песочным.',
        'Когда ему было 7 лет, его галактика начала воевать с соседней галактикой, и ДеИвОру, сокращённо ДИО, пришлось эвакуироваться вместе с семьёй в другую галактику. Новая галактика ему очень не нравилась, и он хотел вернуться, хотя уже не мог.',
        'Однажды он купил у торговца с планеты кузнецов старинные часы. Он долго колебался между часами и странной чёрной маской, но всё-таки взял часы. Когда он после покупки шёл домой дворами, к нему подошли 6 взрослых и начали срывать с него кроссовки и вырывать из рук часы. В один момент часы засветились зелёным светом, ударившись ДИО об лицо, и вросли в него.',
        'Сначала ДИО оставался просто пацаном с часами вместо лица, но в один день его ударили ножом в спину одноклассники-подростки за то, что он не отдал им деньги. После этого тело ДИО взлетело в небо и начало притягивать часы из всей мультивселенной, создав ему новое тело. Так он обрёл зелёную энергию для контроля времени и жёлтую для битв.',
        'После этого он решил во что бы то ни стало уничтожить врагов своей родной галактики и сделать это во всех временных линиях. Через 200 лет он вернулся с поля битв с оторванной ногой и золотым мечом в ней. Он сел на трон времени, в его спину повтыкались все трубки со временем из каждой вселенной, а в процессе битвы он открыл новую, оранжевую энергию. Когда он восстановится в будущем, то обретёт полную силу оранжевой энергии, сможет управлять временем даже без трона и, вероятно, обретёт топор времени.'
      ]
    },
    'sleep-devourer': {
      title: 'Сонный пожиратель',
      image: '',
      paragraphs: [
        'Сонный пожиратель — существо с 4 лицами, которое питается страхами во сне. Может погружать в сон в радиусе тысячи световых лет, а также погружать в сон, в котором 1 реальная секунда будет длиться бесконечно лет. При этом он не злодей: если захочет, то может погрузить человека в мир мечты во сне.'
      ]
    },
    knight: {
      title: 'Рыцарь',
      image: '',
      paragraphs: [
        'Он жил во времена замков, принцев и принцесс, а также боёв рыцарей насмерть и сам был одним из них.',
        'В один день он нашёл какой-то проход, вошёл в него и оказался на острове посреди белой пустоты.',
        'Там он прожил сотни лет, встретился с Володей и в конце концов пожертвовал собой ради спасения Володи от Пустотного пожирателя.'
      ]
    },
    'creation-artifact': {
      title: 'Артефакт сотворения',
      image: 'creationstone.jpg',
      paragraphs: [
        'Артефакт сотворения — это смесь материи, созданная при Большом взрыве. Из-за него события Кидалки отделились от событий реального мира.',
        'Тот, кто им владеет, владеет всей Кидалкой. Про его местоположение не знают даже создатель и админы, и за ним охотятся все — от Пепла до Главного Злодея.'
      ]
    },
    'doctor-mei': {
      title: 'Доктор Мей',
      image: 'doctor-mei.jpg',
      paragraphs: [
        'Её имя Мей. Раньше она работала в местной лаборатории, изучала вирусы и находила лекарства. Но в один день она создала новое лекарство и опробовала на себе, ведь подопытных людей ещё не привели. Поначалу после того, как она вколола в себя шприц, она ничего не почувствовала, но со временем её здоровье стало ухудшаться: болела голова, спина, появился жар. Сначала Мей подумала, что просто заболела обычной простудой и волноваться незачем. Но на следующее утро поняла, что у неё появились уши мыши и хвост. Мей очень боялась мышей, поэтому сначала попыталась оторвать уши и хвост, но, почувствовав боль, словно ей отрывают конечность, прекратила. Так она стала полумышь-получеловек.',
        'Вскоре её изгнали из деревни, ведь думали, что она принесёт разные болезни, в том числе и чуму. Мей пошла в другую, совсем незнакомую ей деревню. Несмотря на это, она продолжила делать лекарства и всё изучать, но своей лаборатории у неё уже не было. Поэтому она носила с собой на поясе пробирки с лекарствами и антидотами. Полуперевоплощение в мышь помогало Мей вынюхивать травы для лекарств и понимать, ядовитые они или нет.',
        'Однажды Мей снова пошла искать травы, но учуяла запах металла, то ли меди. Она порылась в траве и нашла там... часы? Они не выглядели как обычные часы: стрелки были обвиты золотой проволокой, а вместо времени там были годы (например, стрелка показывала на 1613 год, и это не тот год, который сейчас, а годы шли дальше). Из любопытства Мей нажала на 2021 год. Сначала перед глазами вспыхнул яркий свет, потом наступила темнота, а затем она оказалась в совсем незнакомом ей лесу. Вдруг она услышала странный звук, будто кто-то очень-очень быстро пробежал. Она пошла на звук и увидела серую дорогу, по которой ехали машины. Мей открыла рот от удивления и стояла за деревом минут пять, не в силах пошевелиться, провожая взглядом каждую проезжающую машину. Потом она всё-таки пришла в себя, увидела небольшой домик на другом краю дороги, аккуратно перебежала туда, где в окнах не горел свет, тихо постучала в дверь и стала ждать... ждать... ждать.'
      ]
    }
  };

  const tiles = document.querySelectorAll('.fandom-tile');
  const charCubes = document.querySelectorAll('.char-cube');
  const cubesPanel = document.getElementById('character-cubes-panel');
  const otherPanel = document.getElementById('other-characters-panel');
  const artifactsPanel = document.getElementById('artifacts-cubes-panel');
  const heroesPanel = document.getElementById('heroes-cubes-panel');
  const infoCard = document.getElementById('info-card');
  const cardTitle = document.getElementById('card-title');
  const cardText = document.getElementById('card-text');
  const closeBtn = document.getElementById('close-btn');
  const closePanelBtns = document.querySelectorAll('.close-panel-btn');
  const backToSectionsBtns = document.querySelectorAll('.back-to-sections-btn');

  const modal = document.getElementById('character-modal');
  const modalTitle = document.getElementById('modal-char-title');
  const modalBody = document.getElementById('modal-char-text');
  const modalBackBtn = document.getElementById('modal-back-btn');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  const photoImg = document.getElementById('char-photo-img');
  const photoPlaceholder = document.getElementById('photo-placeholder');

  let lastOpenedPanel = cubesPanel;
  let tapeStyleTag = null;
  let tapeLayer = null;

  function ensureTapeStyles() {
    if (tapeStyleTag) return;
    tapeStyleTag = document.createElement('style');
    tapeStyleTag.id = 'villain-tape-styles';
    tapeStyleTag.textContent = `
      @keyframes villainTapeScrollLeft {
        0% { transform: translate3d(0, 0, 0); }
        100% { transform: translate3d(-50%, 0, 0); }
      }
      @keyframes villainTapeScrollRight {
        0% { transform: translate3d(-50%, 0, 0); }
        100% { transform: translate3d(0, 0, 0); }
      }
      .villain-hazard-tape {
        position: fixed;
        left: -20vw;
        width: 140vw;
        height: 44px;
        overflow: hidden;
        display: flex;
        align-items: center;
        background: repeating-linear-gradient(
          -45deg,
          rgba(28, 4, 4, 0.94) 0px,
          rgba(28, 4, 4, 0.94) 18px,
          rgba(120, 12, 12, 0.88) 18px,
          rgba(120, 12, 12, 0.88) 36px
        );
        border-top: 2px solid rgba(255, 85, 85, 0.75);
        border-bottom: 2px solid rgba(255, 85, 85, 0.75);
        box-shadow: 0 0 22px rgba(255, 30, 30, 0.35);
        pointer-events: none;
        user-select: none;
      }
      .villain-hazard-track {
        display: flex;
        align-items: center;
        width: max-content;
        white-space: nowrap;
        will-change: transform;
      }
      .villain-hazard-track.scroll-left {
        animation: villainTapeScrollLeft 14s linear infinite;
      }
      .villain-hazard-track.scroll-right {
        animation: villainTapeScrollRight 16s linear infinite;
      }
      .villain-hazard-phrase {
        padding: 0 28px;
        color: #ff8585;
        font-family: "Courier New", Courier, monospace;
        font-size: 14px;
        font-weight: 700;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        text-shadow: 0 0 8px rgba(255, 50, 50, 0.55);
      }
    `;
    document.head.appendChild(tapeStyleTag);
  }

  function ensureTapeLayer() {
    if (tapeLayer) return tapeLayer;
    tapeLayer = document.createElement('div');
    tapeLayer.id = 'villain-404-tape-layer';
    Object.assign(tapeLayer.style, {
      position: 'fixed',
      inset: '0',
      zIndex: '2147483642',
      pointerEvents: 'none',
      overflow: 'hidden',
      display: 'none'
    });
    document.body.appendChild(tapeLayer);
    return tapeLayer;
  }

  function stopRollingError404() {
    if (tapeLayer) {
      tapeLayer.style.display = 'none';
      tapeLayer.innerHTML = '';
    }
  }

  function startRollingError404() {
    ensureTapeStyles();
    const layer = ensureTapeLayer();
    layer.innerHTML = '';
    layer.style.display = 'block';

    const phrase = 'error 404. информация удалена группой оперативного реагирования главного злодея';
    const strips = [
      { top: '10%', angle: '-4deg', dir: 'scroll-left', duration: '15s', phrase },
      { top: '28%', angle: '3deg', dir: 'scroll-right', duration: '17s', phrase },
      { top: '52%', angle: '-3deg', dir: 'scroll-left', duration: '16s', phrase },
      { top: '74%', angle: '4deg', dir: 'scroll-right', duration: '18s', phrase },
      { top: '89%', angle: '-2deg', dir: 'scroll-left', duration: '14s', phrase }
    ];

    strips.forEach((cfg) => {
      const tape = document.createElement('div');
      tape.className = 'villain-hazard-tape';
      tape.style.top = cfg.top;
      tape.style.transform = `rotate(${cfg.angle})`;

      const track = document.createElement('div');
      track.className = `villain-hazard-track ${cfg.dir}`;
      track.style.animationDuration = cfg.duration;

      for (let i = 0; i < 12; i++) {
        const span = document.createElement('span');
        span.className = 'villain-hazard-phrase';
        span.textContent = cfg.phrase;
        track.appendChild(span);
      }

      tape.appendChild(track);
      layer.appendChild(tape);
    });
  }

  function initCubeThumbnails() {
    charCubes.forEach((cube) => {
      const charKey = cube.getAttribute('data-character');
      const data = charactersData[charKey];
      const labelEl = cube.querySelector('.cube-name');
      const charLabel = labelEl ? labelEl.textContent.trim() : charKey;

      if (data && data.questionPhoto) {
        cube.classList.add('has-photo');
        const qBadge = document.createElement('div');
        qBadge.className = 'cube-photo cube-question-mark';
        qBadge.textContent = '?';
        Object.assign(qBadge.style, {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2.4rem',
          fontWeight: '700',
          color: '#ff6b6b',
          background: 'rgba(28, 6, 6, 0.75)'
        });
        cube.prepend(qBadge);
        return;
      }

      if (!data || !data.image) {
        cube.classList.remove('has-photo');
        return;
      }

      const thumb = document.createElement('img');
      thumb.className = 'cube-photo';
      thumb.src = data.image;
      thumb.alt = charLabel;
      thumb.loading = 'lazy';

      thumb.addEventListener('load', () => {
        cube.classList.add('has-photo');
      });

      thumb.addEventListener('error', () => {
        cube.classList.remove('has-photo');
        thumb.remove();
      });

      cube.prepend(thumb);
    });
  }

  initCubeThumbnails();

  function showPlaceholder(customSymbol = '') {
    photoImg.classList.add('hidden');
    photoPlaceholder.textContent = customSymbol;
    photoPlaceholder.classList.remove('hidden');
  }

  function applyPhotoToModal(src, questionPhoto = false) {
    if (questionPhoto) {
      showPlaceholder('?');
      return;
    }

    if (!src) {
      showPlaceholder('');
      return;
    }

    photoPlaceholder.textContent = '';
    photoImg.src = src;
    photoImg.classList.remove('hidden');
    photoPlaceholder.classList.add('hidden');
  }

  function renderCharacterText(paragraphs) {
    modalBody.innerHTML = '';
    const list = Array.isArray(paragraphs) && paragraphs.length ? paragraphs : [''];
    list.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      modalBody.appendChild(p);
    });
  }

  function openCharacterModal(charKey, sourcePanel) {
    const data = charactersData[charKey];
    if (!data) return;

    lastOpenedPanel = sourcePanel || cubesPanel;
    modalTitle.textContent = data.title;
    renderCharacterText(data.paragraphs);
    applyPhotoToModal(data.image || '', Boolean(data.questionPhoto));

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    if (data.rollingError404) {
      startRollingError404();
    } else {
      stopRollingError404();
    }
  }

  function closeCharacterModal() {
    stopRollingError404();
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function closeAllPanels() {
    stopRollingError404();
    infoCard.classList.add('hidden');
    cubesPanel.classList.add('hidden');
    otherPanel.classList.add('hidden');
    artifactsPanel.classList.add('hidden');
    heroesPanel.classList.add('hidden');
    tiles.forEach((t) => t.classList.remove('active'));
  }

  tiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      const key = tile.getAttribute('data-section');
      tiles.forEach((t) => t.classList.remove('active'));
      tile.classList.add('active');

      if (key === 'characters') {
        infoCard.classList.add('hidden');
        otherPanel.classList.add('hidden');
        artifactsPanel.classList.add('hidden');
        heroesPanel.classList.add('hidden');
        cubesPanel.classList.remove('hidden');
        return;
      }

      if (key === 'other-characters') {
        infoCard.classList.add('hidden');
        cubesPanel.classList.add('hidden');
        artifactsPanel.classList.add('hidden');
        heroesPanel.classList.add('hidden');
        otherPanel.classList.remove('hidden');
        return;
      }

      if (key === 'artifacts') {
        infoCard.classList.add('hidden');
        cubesPanel.classList.add('hidden');
        otherPanel.classList.add('hidden');
        heroesPanel.classList.add('hidden');
        artifactsPanel.classList.remove('hidden');
        return;
      }

      if (key === 'heroes') {
        infoCard.classList.add('hidden');
        cubesPanel.classList.add('hidden');
        otherPanel.classList.add('hidden');
        artifactsPanel.classList.add('hidden');
        heroesPanel.classList.remove('hidden');
        return;
      }

      const data = sectionsData[key];
      if (!data) return;

      cubesPanel.classList.add('hidden');
      otherPanel.classList.add('hidden');
      artifactsPanel.classList.add('hidden');
      heroesPanel.classList.add('hidden');
      cardTitle.textContent = data.title;
      cardText.textContent = data.text;
      infoCard.classList.remove('hidden');
    });
  });

  charCubes.forEach((cube) => {
    cube.addEventListener('click', () => {
      const charKey = cube.getAttribute('data-character');
      const parentPanel = cube.closest('.character-cubes-panel') || cubesPanel;
      openCharacterModal(charKey, parentPanel);
    });
  });

  photoImg.addEventListener('error', () => {
    showPlaceholder('');
  });

  modalBackBtn.addEventListener('click', () => {
    const panelToShow = lastOpenedPanel;
    closeCharacterModal();
    if (panelToShow) {
      panelToShow.classList.remove('hidden');
    }
  });

  modalCloseBtn.addEventListener('click', () => {
    closeCharacterModal();
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeCharacterModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeCharacterModal();
    }
  });

  backToSectionsBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      closeAllPanels();
    });
  });

  closeBtn.addEventListener('click', () => {
    closeAllPanels();
  });

  closePanelBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      closeAllPanels();
    });
  });
})();