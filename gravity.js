(() => {
  const DESKTOP_SPEED = 1.15;
  const MOBILE_SPEED = 0.8;
  const HOVER_DAMPING = 0.25;
  const EDGE_PAD = 10;

  let tiles = [];
  let bodies = [];
  let isMoving = true;
  let rafId = null;
  let toggleBtn = null;

  function getViewport() {
    const vw = window.innerWidth || document.documentElement.clientWidth || 800;
    const vh = window.innerHeight || document.documentElement.clientHeight || 600;
    return { vw, vh };
  }

  function isMobileViewport() {
    return getViewport().vw <= 740;
  }

  function getSpeed() {
    return isMobileViewport() ? MOBILE_SPEED : DESKTOP_SPEED;
  }

  function getTileSize() {
    const { vw } = getViewport();
    if (vw <= 380) return 76;
    if (vw <= 480) return 92;
    if (vw <= 740) return 106;
    return 132;
  }

  function clampPosition(x, y, w, h) {
    const { vw, vh } = getViewport();
    const maxX = Math.max(EDGE_PAD, vw - w - EDGE_PAD);
    const maxY = Math.max(EDGE_PAD, vh - h - EDGE_PAD);
    return {
      x: Math.min(Math.max(EDGE_PAD, x), maxX),
      y: Math.min(Math.max(EDGE_PAD, y), maxY)
    };
  }

  function createToggleButton() {
    if (toggleBtn) return;

    toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.id = 'gravity-mode-toggle';
    toggleBtn.textContent = 'Режим: Движущиеся';

    Object.assign(toggleBtn.style, {
      position: 'fixed',
      top: '14px',
      right: '14px',
      zIndex: '30',
      padding: '7px 12px',
      borderRadius: '8px',
      border: '1px solid rgba(255, 255, 255, 0.26)',
      background: 'rgba(10, 14, 28, 0.82)',
      color: '#ffffff',
      fontSize: '0.8rem',
      fontWeight: '600',
      lineHeight: '1.2',
      cursor: 'pointer',
      backdropFilter: 'blur(8px)',
      boxShadow: '0 6px 18px rgba(0, 0, 0, 0.6)',
      transition: 'background 0.2s ease, border-color 0.2s ease, transform 0.15s ease',
      userSelect: 'none',
      WebkitUserSelect: 'none',
      touchAction: 'manipulation'
    });

    toggleBtn.addEventListener('mouseenter', () => {
      toggleBtn.style.background = 'rgba(22, 30, 58, 0.94)';
      toggleBtn.style.borderColor = 'rgba(255, 255, 255, 0.65)';
    });

    toggleBtn.addEventListener('mouseleave', () => {
      toggleBtn.style.background = 'rgba(10, 14, 28, 0.82)';
      toggleBtn.style.borderColor = 'rgba(255, 255, 255, 0.26)';
    });

    toggleBtn.addEventListener('click', () => {
      setMovingMode(!isMoving);
    });

    document.body.appendChild(toggleBtn);
  }

  function updateToggleLabel() {
    if (!toggleBtn) return;
    toggleBtn.textContent = isMoving ? 'Режим: Движущиеся' : 'Режим: Статичные';
    toggleBtn.style.borderColor = isMoving
      ? 'rgba(255, 255, 255, 0.26)'
      : 'rgba(160, 200, 255, 0.65)';
  }

  function computeStaticGridPositions(size) {
    const { vw, vh } = getViewport();
    const count = bodies.length;
    if (!count) return [];

    const gap = size <= 92 ? 8 : 12;
    const usableW = Math.max(size, vw - EDGE_PAD * 2);
    const cols = Math.max(1, Math.min(count, Math.floor((usableW + gap) / (size + gap))));
    const rows = Math.ceil(count / cols);
    const totalGridH = rows * size + (rows - 1) * gap;
    const startY = Math.max(EDGE_PAD, vh - totalGridH - 24);

    const positions = [];
    for (let idx = 0; idx < count; idx++) {
      const row = Math.floor(idx / cols);
      const col = idx % cols;
      const itemsInRow = row === rows - 1 ? count - row * cols : cols;
      const rowW = itemsInRow * size + (itemsInRow - 1) * gap;
      const startX = Math.max(EDGE_PAD, (vw - rowW) / 2);

      const rawX = startX + col * (size + gap);
      const rawY = startY + row * (size + gap);
      const clamped = clampPosition(rawX, rawY, size, size);

      positions.push({ x: clamped.x, y: clamped.y });
    }

    return positions;
  }

  function applyTileSizeToBody(b, size) {
    b.w = size;
    b.h = size;
    b.el.style.width = `${size}px`;
    b.el.style.height = `${size}px`;
    b.el.style.minWidth = `${size}px`;
    b.el.style.minHeight = `${size}px`;
    b.el.style.maxWidth = `${size}px`;
    b.el.style.maxHeight = `${size}px`;
  }

  function applyStaticLayout() {
    const size = getTileSize();
    const gridPos = computeStaticGridPositions(size);

    bodies.forEach((b, i) => {
      applyTileSizeToBody(b, size);
      const pos = gridPos[i] || clampPosition(EDGE_PAD, EDGE_PAD, size, size);
      b.x = pos.x;
      b.y = pos.y;
      b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0)`;
    });
  }

  function setMovingMode(moving) {
    isMoving = moving;
    updateToggleLabel();

    if (isMoving) {
      const size = getTileSize();
      const spd = getSpeed();
      bodies.forEach((b, i) => {
        applyTileSizeToBody(b, size);
        const clamped = clampPosition(b.x, b.y, b.w, b.h);
        b.x = clamped.x;
        b.y = clamped.y;
        const angle = (Math.PI * 2 * i) / bodies.length + 0.45 + (Math.random() - 0.5) * 0.35;
        b.vx = Math.cos(angle) * spd;
        b.vy = Math.sin(angle) * spd;
      });
      if (!rafId && bodies.length) {
        rafId = requestAnimationFrame(tick);
      }
    } else {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      applyStaticLayout();
    }
  }

  function initBodies() {
    tiles = Array.from(document.querySelectorAll('.fandom-tile'));
    if (!tiles.length) return;

    const size = getTileSize();
    const spd = getSpeed();

    bodies = tiles.map((el, i) => {
      const r = el.getBoundingClientRect();
      const clamped = clampPosition(r.left, r.top, size, size);
      const angle = (Math.PI * 2 * i) / tiles.length + 0.45 + (Math.random() - 0.5) * 0.35;

      el.style.position = 'fixed';
      el.style.left = '0px';
      el.style.top = '0px';
      el.style.aspectRatio = '1 / 1';
      el.style.margin = '0';
      el.style.zIndex = '10';
      el.style.userSelect = 'none';
      el.style.webkitUserSelect = 'none';
      el.style.touchAction = 'manipulation';

      const body = {
        el,
        x: clamped.x,
        y: clamped.y,
        w: size,
        h: size,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        hovered: false
      };

      applyTileSizeToBody(body, size);

      el.addEventListener('mouseenter', () => {
        body.hovered = true;
      });
      el.addEventListener('mouseleave', () => {
        body.hovered = false;
      });

      return body;
    });

    createToggleButton();
    updateToggleLabel();
  }

  function getActiveObstacles() {
    const ids = ['character-cubes-panel', 'other-characters-panel', 'heroes-cubes-panel', 'info-card'];
    const pad = 10;
    const obstacles = [];

    for (const id of ids) {
      const el = document.getElementById(id);
      if (!el || el.classList.contains('hidden')) continue;
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        obstacles.push({
          left: r.left - pad,
          right: r.right + pad,
          top: r.top - pad,
          bottom: r.bottom + pad
        });
      }
    }

    return obstacles;
  }

  function bounceOffObstacle(b, obs) {
    const bx2 = b.x + b.w;
    const by2 = b.y + b.h;

    if (bx2 <= obs.left || b.x >= obs.right || by2 <= obs.top || b.y >= obs.bottom) {
      return;
    }

    const overlapLeft = bx2 - obs.left;
    const overlapRight = obs.right - b.x;
    const overlapTop = by2 - obs.top;
    const overlapBottom = obs.bottom - b.y;

    const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

    if (minOverlap === overlapLeft) {
      b.x = obs.left - b.w;
      b.vx = -Math.abs(b.vx);
    } else if (minOverlap === overlapRight) {
      b.x = obs.right;
      b.vx = Math.abs(b.vx);
    } else if (minOverlap === overlapTop) {
      b.y = obs.top - b.h;
      b.vy = -Math.abs(b.vy);
    } else {
      b.y = obs.bottom;
      b.vy = Math.abs(b.vy);
    }
  }

  function stepPhysics() {
    const { vw, vh } = getViewport();
    const obstacles = getActiveObstacles();

    for (const b of bodies) {
      const mult = b.hovered ? HOVER_DAMPING : 1;
      b.x += b.vx * mult;
      b.y += b.vy * mult;

      if (b.x < EDGE_PAD) {
        b.x = EDGE_PAD;
        b.vx = Math.abs(b.vx);
      } else if (b.x + b.w > vw - EDGE_PAD) {
        b.x = vw - EDGE_PAD - b.w;
        b.vx = -Math.abs(b.vx);
      }

      if (b.y < EDGE_PAD) {
        b.y = EDGE_PAD;
        b.vy = Math.abs(b.vy);
      } else if (b.y + b.h > vh - EDGE_PAD) {
        b.y = vh - EDGE_PAD - b.h;
        b.vy = -Math.abs(b.vy);
      }

      for (const obs of obstacles) {
        bounceOffObstacle(b, obs);
      }

      const clamped = clampPosition(b.x, b.y, b.w, b.h);
      b.x = clamped.x;
      b.y = clamped.y;
    }

    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i];
        const b = bodies[j];

        const ax2 = a.x + a.w;
        const ay2 = a.y + a.h;
        const bx2 = b.x + b.w;
        const by2 = b.y + b.h;

        if (ax2 > b.x && a.x < bx2 && ay2 > b.y && a.y < by2) {
          const overlapX = Math.min(ax2 - b.x, bx2 - a.x);
          const overlapY = Math.min(ay2 - b.y, by2 - a.y);

          if (overlapX < overlapY) {
            const push = overlapX / 2;
            if (a.x + a.w / 2 < b.x + b.w / 2) {
              a.x -= push;
              b.x += push;
            } else {
              a.x += push;
              b.x -= push;
            }
            const tmpVx = a.vx;
            a.vx = b.vx;
            b.vx = tmpVx;
          } else {
            const push = overlapY / 2;
            if (a.y + a.h / 2 < b.y + b.h / 2) {
              a.y -= push;
              b.y += push;
            } else {
              a.y += push;
              b.y -= push;
            }
            const tmpVy = a.vy;
            a.vy = b.vy;
            b.vy = tmpVy;
          }
        }
      }
    }
  }

  function applyTransforms() {
    for (const b of bodies) {
      b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0)`;
    }
  }

  function tick() {
    if (!isMoving) {
      rafId = null;
      return;
    }
    stepPhysics();
    applyTransforms();
    rafId = requestAnimationFrame(tick);
  }

  function handleResize() {
    if (!isMoving) {
      applyStaticLayout();
      return;
    }

    const size = getTileSize();
    const spd = getSpeed();

    for (const b of bodies) {
      applyTileSizeToBody(b, size);
      const len = Math.hypot(b.vx, b.vy) || 1;
      b.vx = (b.vx / len) * spd;
      b.vy = (b.vy / len) * spd;

      const clamped = clampPosition(b.x, b.y, b.w, b.h);
      b.x = clamped.x;
      b.y = clamped.y;
    }
  }

  window.addEventListener('load', () => {
    initBodies();
    if (bodies.length && isMoving) {
      rafId = requestAnimationFrame(tick);
    }
  });

  window.addEventListener('resize', handleResize);
})();