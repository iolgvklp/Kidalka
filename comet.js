(() => {
  const ONE_MINUTE_MS = 60 * 1000;
  const BASE_CHANCE = 0.005;
  const SHOW_TEST_BUTTON = true;
  const RIDDLE_TIME_SECONDS = 25;
  const COMET_DURATION_MS = 7500;
  const TV_MESSAGE_HIDE_MS = 15000;
  const JUGGERNAUT_YOUTUBE_VIDEO_ID = "l8Dq1GZdIIM";

  const VALID_CODES = {};
  const REDIRECT_CODES = {};

  const VILLAIN_VERSE = [
    "Нечеловеческих высот",
    "Достиг он лишь за миг",
    "И больше чисел с двухсот",
    "Нулями он размером",
    "Король, убийца, истребитель",
    "Как его только не зовут",
    "И админам будет тяжко",
    "Если вдруг в бою сойдут",
    "И возможно некоторые",
    "В битве в землю полягут",
    "И скажи это имя или же тебя убьют"
  ];

  const BREACH_LINES = [
    "взломано. мы уже выехали.",
    "главный злодей тут.",
    "ошибка спасения гексавселенной.",
    "познакомлю тебя со своим другом биллом."
  ];

  const CLOCK_IDLE_PHRASES = [
    "Что ждёшь?",
    "Ну не настолько буквально ждать?",
    "У тебя сильно много свободного ВРЕМЕНИ?"
  ];

  const styleTag = document.createElement("style");
  styleTag.textContent = `
    @keyframes cometTvScanline {
      0% { transform: translateY(-20%); }
      100% { transform: translateY(520%); }
    }
    @keyframes cometTvStaticShift {
      0% { background-position: 0 0, 0 0, 0 0; }
      50% { background-position: 14px -9px, -11px 13px, 0 0; }
      100% { background-position: -8px 16px, 12px -7px, 0 0; }
    }
    @keyframes cometCasinoSlideIn {
      0% { transform: translateY(48px) scale(0.96); opacity: 0; }
      100% { transform: translateY(0) scale(1); opacity: 1; }
    }
    @keyframes cometBreachScroll {
      0% { transform: translateY(60%); }
      100% { transform: translateY(-100%); }
    }
    @keyframes cometEyePulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.06); }
    }
    @keyframes cometGearSpinSlow {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes cometGearSpinReverse {
      0% { transform: rotate(360deg); }
      100% { transform: rotate(0deg); }
    }
    .comet-projectile::before {
      content: "";
      position: absolute;
      left: 50%;
      top: 50%;
      width: 72px;
      height: 72px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: transparent;
    }
  `;
  document.head.appendChild(styleTag);

  const skyLayer = document.createElement("div");
  skyLayer.className = "comet-sky-layer";
  skyLayer.style.cssText = `
    position: fixed !important;
    inset: 0 !important;
    z-index: 2147483640 !important;
    pointer-events: none !important;
    overflow: hidden !important;
  `;
  document.body.appendChild(skyLayer);

  const screen = document.createElement("div");
  screen.className = "comet-input-screen";
  screen.setAttribute("aria-hidden", "true");
  screen.style.cssText = `
    position: fixed !important;
    inset: 0 !important;
    z-index: 2147483645 !important;
    display: none;
    align-items: center !important;
    justify-content: center !important;
    padding: 20px !important;
    background: rgba(5, 8, 16, 0.96) !important;
    backdrop-filter: blur(8px) !important;
    overflow-y: auto !important;
  `;

  const panel = document.createElement("div");
  panel.className = "comet-riddle-panel";
  panel.style.cssText = `
    width: min(640px, 94vw) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 16px !important;
    align-items: center !important;
    text-align: center !important;
  `;

  const timerBox = document.createElement("div");
  timerBox.className = "comet-timer";
  timerBox.textContent = `00:${RIDDLE_TIME_SECONDS}`;
  timerBox.style.cssText = `
    padding: 6px 14px !important;
    border: 1px solid rgba(255, 138, 0, 0.45) !important;
    border-radius: 999px !important;
    background: rgba(255, 106, 0, 0.12) !important;
    color: #ff9d3b !important;
    font: 700 15px/1.2 monospace !important;
    letter-spacing: 0.08em !important;
  `;

  const verseBox = document.createElement("div");
  verseBox.className = "comet-riddle-verse";
  verseBox.innerHTML = VILLAIN_VERSE.join("<br>");
  verseBox.style.cssText = `
    color: #eef4ff !important;
    font: 500 clamp(15px, 2vw, 18px)/1.55 system-ui, -apple-system, sans-serif !important;
    text-shadow: 0 0 18px rgba(124, 196, 255, 0.2) !important;
  `;

  const statusText = document.createElement("div");
  statusText.className = "comet-status-text";
  statusText.style.cssText = `
    min-height: 20px !important;
    color: #ff6b4a !important;
    font: 600 13px/1.3 system-ui, -apple-system, sans-serif !important;
  `;

  const input = document.createElement("input");
  input.type = "text";
  input.id = "comet-riddle-field";
  input.className = "comet-input-field";
  input.placeholder = "...";
  input.autocomplete = "off";
  input.style.cssText = `
    width: 100% !important;
    max-width: 540px !important;
    padding: 15px 18px !important;
    border: 1px solid rgba(255, 255, 255, 0.25) !important;
    border-radius: 12px !important;
    background: rgba(255, 255, 255, 0.06) !important;
    color: #ffffff !important;
    font: 500 18px/1.35 system-ui, -apple-system, sans-serif !important;
    outline: none !important;
    text-align: center !important;
  `;

  panel.appendChild(timerBox);
  panel.appendChild(verseBox);
  panel.appendChild(statusText);
  panel.appendChild(input);
  screen.appendChild(panel);
  document.body.appendChild(screen);

  const tvOverlay = document.createElement("div");
  tvOverlay.className = "comet-tv-overlay";
  tvOverlay.setAttribute("aria-hidden", "true");
  tvOverlay.style.cssText = `
    position: fixed !important;
    inset: 0 !important;
    z-index: 2147483646 !important;
    display: none;
    align-items: center !important;
    justify-content: center !important;
    padding: 20px !important;
    background-color: #110701 !important;
    background-image:
      linear-gradient(rgba(255, 115, 0, 0.14) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 115, 0, 0.14) 1px, transparent 1px),
      radial-gradient(circle at center, rgba(255, 115, 0, 0.24) 0%, rgba(10, 4, 1, 0.96) 75%) !important;
    background-size: 8px 8px, 8px 8px, 100% 100% !important;
    font-family: "Courier New", Courier, monospace !important;
  `;

  // Полноэкранная сцена Часовщика
  const clockmakerFullscreenOverlay = document.createElement("div");
  clockmakerFullscreenOverlay.className = "comet-clockmaker-fullscreen";
  clockmakerFullscreenOverlay.style.cssText = `
    position: fixed !important;
    inset: 0 !important;
    z-index: 2147483647 !important;
    display: none;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding: 36px 24px !important;
    background:
      radial-gradient(circle at center, rgba(255, 136, 26, 0.22) 0%, rgba(12, 5, 1, 0.98) 72%) !important;
    background-color: #0c0501 !important;
    font-family: "Courier New", Courier, monospace !important;
    user-select: none !important;
  `;

  const clockmakerTopBar = document.createElement("div");
  clockmakerTopBar.style.cssText = `
    width: 100% !important;
    display: flex !important;
    justify-content: flex-end !important;
  `;

  const clockmakerTerminalBtn = document.createElement("button");
  clockmakerTerminalBtn.type = "button";
  clockmakerTerminalBtn.textContent = "ТЕРМИНАЛ";
  clockmakerTerminalBtn.style.cssText = `
    padding: 9px 18px !important;
    border: 1px solid rgba(255, 157, 59, 0.7) !important;
    border-radius: 10px !important;
    background: rgba(20, 9, 2, 0.92) !important;
    color: #ffb85c !important;
    font: 700 13px/1.1 "Courier New", Courier, monospace !important;
    letter-spacing: 0.1em !important;
    cursor: pointer !important;
  `;
  clockmakerTopBar.appendChild(clockmakerTerminalBtn);

  const mechanicalClockFullscreenWrap = document.createElement("div");
  mechanicalClockFullscreenWrap.innerHTML = `
    <svg width="190" height="190" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="66" cy="66" r="58" fill="#180b03" stroke="#ff9d3b" stroke-width="4"/>
      <circle cx="66" cy="66" r="49" stroke="rgba(255, 157, 59, 0.35)" stroke-width="1.5" stroke-dasharray="4 4"/>
      <g style="transform-origin: 66px 66px; animation: cometGearSpinSlow 18s linear infinite;">
        <circle cx="66" cy="66" r="24" stroke="rgba(255, 136, 26, 0.4)" stroke-width="4" stroke-dasharray="7 5"/>
      </g>
      <g style="transform-origin: 66px 66px; animation: cometGearSpinReverse 9s linear infinite;">
        <circle cx="66" cy="66" r="13" stroke="rgba(255, 194, 102, 0.5)" stroke-width="3" stroke-dasharray="4 4"/>
      </g>
      <line x1="66" y1="66" x2="66" y2="28" stroke="#ffd180" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="66" y1="66" x2="96" y2="66" stroke="#ff9d3b" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="66" cy="66" r="5" fill="#ff9d3b" stroke="#080301" stroke-width="1.5"/>
    </svg>
  `;
  mechanicalClockFullscreenWrap.style.cssText = `
    margin: auto !important;
    filter: drop-shadow(0 0 26px rgba(255, 136, 26, 0.5)) !important;
  `;

  const clockmakerDialogueWindow = document.createElement("div");
  clockmakerDialogueWindow.className = "comet-clockmaker-dialogue-window";
  clockmakerDialogueWindow.style.cssText = `
    width: min(760px, 94vw) !important;
    padding: 22px 24px !important;
    border: 2px solid rgba(255, 157, 59, 0.75) !important;
    border-radius: 16px !important;
    background: rgba(16, 7, 2, 0.94) !important;
    box-shadow: 0 0 32px rgba(255, 136, 26, 0.25), inset 0 0 24px rgba(0, 0, 0, 0.85) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 14px !important;
    cursor: pointer !important;
  `;

  const clockmakerLineText = document.createElement("div");
  clockmakerLineText.style.cssText = `
    color: #ffd180 !important;
    font: 700 clamp(16px, 2.2vw, 22px)/1.5 "Courier New", Courier, monospace !important;
    text-align: center !important;
    text-shadow: 0 0 12px rgba(255, 136, 26, 0.45) !important;
  `;

  const clockmakerChoicesRow = document.createElement("div");
  clockmakerChoicesRow.style.cssText = `
    display: none;
    flex-wrap: wrap !important;
    justify-content: center !important;
    gap: 14px !important;
    padding-top: 6px !important;
  `;

  const acceptBtn = document.createElement("button");
  acceptBtn.type = "button";
  acceptBtn.textContent = "ПРИНЯТЬ";
  acceptBtn.style.cssText = `
    padding: 11px 24px !important;
    border: 2px solid #ff9d3b !important;
    border-radius: 10px !important;
    background: linear-gradient(180deg, rgba(255, 136, 26, 0.35), rgba(110, 40, 0, 0.7)) !important;
    color: #fff2d6 !important;
    font: 700 14px/1.1 "Courier New", Courier, monospace !important;
    letter-spacing: 0.12em !important;
    cursor: pointer !important;
  `;

  const declineBtn = document.createElement("button");
  declineBtn.type = "button";
  declineBtn.textContent = "ОТКАЗАТЬСЯ";
  declineBtn.style.cssText = `
    padding: 11px 24px !important;
    border: 1px solid rgba(255, 110, 80, 0.7) !important;
    border-radius: 10px !important;
    background: rgba(35, 10, 5, 0.9) !important;
    color: #ff9b85 !important;
    font: 700 14px/1.1 "Courier New", Courier, monospace !important;
    letter-spacing: 0.12em !important;
    cursor: pointer !important;
  `;

  clockmakerChoicesRow.appendChild(acceptBtn);
  clockmakerChoicesRow.appendChild(declineBtn);

  clockmakerDialogueWindow.appendChild(clockmakerLineText);
  clockmakerDialogueWindow.appendChild(clockmakerChoicesRow);

  clockmakerFullscreenOverlay.appendChild(clockmakerTopBar);
  clockmakerFullscreenOverlay.appendChild(mechanicalClockFullscreenWrap);
  clockmakerFullscreenOverlay.appendChild(clockmakerDialogueWindow);
  document.body.appendChild(clockmakerFullscreenOverlay);

  const breachBanner = document.createElement("div");
  breachBanner.className = "comet-breach-banner";
  breachBanner.style.cssText = `
    position: fixed !important;
    inset: 0 !important;
    z-index: 2147483646 !important;
    pointer-events: none !important;
    overflow: hidden !important;
    display: none;
  `;

  const breachStream = document.createElement("div");
  breachStream.style.cssText = `
    position: absolute !important;
    left: 0 !important;
    right: 0 !important;
    top: 0 !important;
    padding: 20px 28px !important;
    color: rgba(255, 110, 110, 0.92) !important;
    font: 700 clamp(15px, 2.2vw, 24px)/1.75 "Courier New", Courier, monospace !important;
    text-transform: uppercase !important;
    letter-spacing: 0.12em !important;
    text-shadow: 0 0 14px rgba(255, 0, 0, 0.95) !important;
    animation: cometBreachScroll 4.5s linear infinite !important;
  `;
  breachStream.innerHTML = Array.from({ length: 14 }, () => BREACH_LINES.join("<br>")).join("<br>");
  breachBanner.appendChild(breachStream);
  document.body.appendChild(breachBanner);

  const eyeMinigameOverlay = document.createElement("div");
  eyeMinigameOverlay.className = "comet-eye-minigame";
  eyeMinigameOverlay.style.cssText = `
    position: fixed !important;
    inset: 0 !important;
    z-index: 2147483647 !important;
    display: none;
    align-items: center !important;
    justify-content: center !important;
    background: #020203 !important;
    overflow: hidden !important;
    user-select: none !important;
    touch-action: none !important;
  `;

  const eyeCenterBox = document.createElement("div");
  eyeCenterBox.style.cssText = `
    position: relative !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 10px !important;
    pointer-events: none !important;
    z-index: 2 !important;
  `;

  const eyeVisual = document.createElement("div");
  eyeVisual.innerHTML = `
    <svg width="170" height="96" viewBox="0 0 170 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 48C26 16 54 6 85 6C116 6 144 16 164 48C144 80 116 90 85 90C54 90 26 80 6 48Z" fill="#120303" stroke="#ff2a2a" stroke-width="4"/>
      <circle cx="85" cy="48" r="24" fill="#ff1e1e" fill-opacity="0.22" stroke="#ff3b3b" stroke-width="3"/>
      <circle cx="85" cy="48" r="10" fill="#050101" stroke="#ff7b7b" stroke-width="2"/>
      <circle cx="92" cy="41" r="3.5" fill="#ffffff"/>
    </svg>
  `;
  eyeVisual.style.cssText = `
    filter: drop-shadow(0 0 24px rgba(255, 30, 30, 0.75)) !important;
    animation: cometEyePulse 1.4s ease-in-out infinite !important;
  `;

  const eyeTimeText = document.createElement("div");
  eyeTimeText.style.cssText = `
    color: #ff5c5c !important;
    font: 700 16px/1.2 "Courier New", Courier, monospace !important;
    letter-spacing: 0.14em !important;
    text-shadow: 0 0 12px rgba(255, 0, 0, 0.85) !important;
  `;

  const eyeTargetsLayer = document.createElement("div");
  eyeTargetsLayer.style.cssText = `
    position: fixed !important;
    inset: 0 !important;
    z-index: 3 !important;
  `;

  const eyeBottomBarWrap = document.createElement("div");
  eyeBottomBarWrap.className = "comet-eye-bar-wrap";
  eyeBottomBarWrap.style.cssText = `
    position: fixed !important;
    left: 50% !important;
    bottom: 28px !important;
    transform: translateX(-50%) !important;
    width: min(540px, 90vw) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
    z-index: 5 !important;
    pointer-events: none !important;
  `;

  const eyeBarTrack = document.createElement("div");
  eyeBarTrack.style.cssText = `
    position: relative !important;
    width: 100% !important;
    height: 24px !important;
    border-radius: 999px !important;
    border: 2px solid #ff3b3b !important;
    background: rgba(24, 4, 4, 0.94) !important;
    box-shadow: 0 0 18px rgba(255, 30, 30, 0.45) !important;
    overflow: hidden !important;
  `;

  const eyeCenterZone = document.createElement("div");
  eyeCenterZone.style.cssText = `
    position: absolute !important;
    left: 36% !important;
    width: 28% !important;
    top: 0 !important;
    bottom: 0 !important;
    background: rgba(255, 90, 90, 0.24) !important;
    border-left: 1px dashed rgba(255, 160, 160, 0.75) !important;
    border-right: 1px dashed rgba(255, 160, 160, 0.75) !important;
    pointer-events: none !important;
  `;

  const eyeSliderThumb = document.createElement("div");
  eyeSliderThumb.style.cssText = `
    position: absolute !important;
    top: 2px !important;
    bottom: 2px !important;
    left: 50% !important;
    width: 26px !important;
    transform: translateX(-50%) !important;
    border-radius: 999px !important;
    background: linear-gradient(180deg, #ff9696, #ff2424) !important;
    box-shadow: 0 0 14px rgba(255, 50, 50, 0.95) !important;
    pointer-events: none !important;
  `;

  eyeBarTrack.appendChild(eyeCenterZone);
  eyeBarTrack.appendChild(eyeSliderThumb);
  eyeBottomBarWrap.appendChild(eyeBarTrack);

  eyeCenterBox.appendChild(eyeVisual);
  eyeCenterBox.appendChild(eyeTimeText);
  eyeMinigameOverlay.appendChild(eyeCenterBox);
  eyeMinigameOverlay.appendChild(eyeTargetsLayer);
  eyeMinigameOverlay.appendChild(eyeBottomBarWrap);
  document.body.appendChild(eyeMinigameOverlay);

  const tvFrame = document.createElement("div");
  tvFrame.className = "comet-tv-frame";
  tvFrame.style.cssText = `
    position: relative !important;
    z-index: 2 !important;
    width: min(740px, 95vw) !important;
    padding: 26px !important;
    border-radius: 30px !important;
    border: 14px solid #070707 !important;
    outline: 3px solid #ff7b00 !important;
    background: #140902 !important;
    box-shadow:
      0 0 0 4px #050505,
      0 0 45px rgba(255, 123, 0, 0.35),
      inset 0 0 24px rgba(0, 0, 0, 0.95) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 14px !important;
  `;

  const tvCrtScreen = document.createElement("div");
  tvCrtScreen.className = "comet-tv-crt";
  tvCrtScreen.style.cssText = `
    position: relative !important;
    min-height: 310px !important;
    padding: 20px !important;
    border-radius: 22px !important;
    border: 5px solid #050505 !important;
    box-shadow:
      0 0 0 2px rgba(255, 140, 26, 0.45),
      inset 0 0 55px rgba(0, 0, 0, 0.95) !important;
    background-color: #160902 !important;
    background-image:
      repeating-radial-gradient(
        circle at 20% 30%,
        rgba(255, 145, 36, 0.14) 0px,
        transparent 2px,
        rgba(255, 120, 0, 0.09) 4px
      ),
      repeating-linear-gradient(
        0deg,
        rgba(255, 130, 0, 0.08) 0px,
        rgba(255, 130, 0, 0.08) 2px,
        transparent 2px,
        transparent 5px
      ),
      radial-gradient(circle at center, rgba(255, 136, 26, 0.22) 0%, rgba(5, 2, 0, 0.96) 82%) !important;
    background-size: 18px 18px, 100% 5px, 100% 100% !important;
    animation: cometTvStaticShift 0.22s steps(2) infinite !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: space-between !important;
    gap: 14px !important;
    overflow: hidden !important;
    transition: background-color 140ms ease, box-shadow 140ms ease !important;
  `;

  const ytHiddenSlot = document.createElement("div");
  ytHiddenSlot.className = "comet-yt-hidden-slot";
  ytHiddenSlot.style.cssText = `
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    opacity: 0 !important;
    overflow: hidden !important;
    pointer-events: none !important;
    z-index: 0 !important;
  `;

  const tvScanBeam = document.createElement("div");
  tvScanBeam.style.cssText = `
    position: absolute !important;
    left: 0 !important;
    right: 0 !important;
    top: 0 !important;
    height: 36px !important;
    background: linear-gradient(
      to bottom,
      transparent,
      rgba(255, 155, 50, 0.16),
      transparent
    ) !important;
    pointer-events: none !important;
    animation: cometTvScanline 3.4s linear infinite !important;
  `;

  const tvMessageBox = document.createElement("div");
  tvMessageBox.className = "comet-tv-message";
  tvMessageBox.style.cssText = `
    position: relative !important;
    z-index: 2 !important;
    margin: auto 0 !important;
    padding: 14px 18px !important;
    border: 1px solid rgba(255, 164, 59, 0.45) !important;
    border-radius: 12px !important;
    background: rgba(14, 6, 1, 0.84) !important;
    color: #ffc266 !important;
    font: 700 clamp(15px, 2.1vw, 20px)/1.45 "Courier New", Courier, monospace !important;
    text-align: center !important;
    text-shadow: 0 0 14px rgba(255, 136, 26, 0.55) !important;
    display: none;
  `;

  const tvErrorCross = document.createElement("div");
  tvErrorCross.className = "comet-tv-cross";
  tvErrorCross.textContent = "✕";
  tvErrorCross.style.cssText = `
    position: absolute !important;
    inset: 0 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: clamp(96px, 20vw, 156px) !important;
    line-height: 1 !important;
    color: #ff2a2a !important;
    text-shadow: 0 0 28px rgba(255, 30, 30, 0.95) !important;
    opacity: 0 !important;
    pointer-events: none !important;
    z-index: 3 !important;
    transition: opacity 120ms ease !important;
  `;

  const tvClockPanel = document.createElement("div");
  tvClockPanel.className = "comet-tv-clock-panel";
  tvClockPanel.style.cssText = `
    position: relative !important;
    z-index: 2 !important;
    margin: auto 0 !important;
    display: none;
    flex-direction: column !important;
    align-items: center !important;
    gap: 14px !important;
  `;

  const tvClockTime = document.createElement("div");
  tvClockTime.className = "comet-tv-clock-time";
  tvClockTime.style.cssText = `
    color: #ff9d3b !important;
    font: 700 clamp(42px, 8vw, 68px)/1.1 "Courier New", Courier, monospace !important;
    letter-spacing: 0.12em !important;
    text-shadow: 0 0 22px rgba(255, 136, 26, 0.55) !important;
  `;

  const tvClockOffsetLabel = document.createElement("div");
  tvClockOffsetLabel.className = "comet-tv-clock-offset";
  tvClockOffsetLabel.style.cssText = `
    color: rgba(255, 184, 92, 0.85) !important;
    font: 700 13px/1.2 "Courier New", Courier, monospace !important;
    letter-spacing: 0.08em !important;
  `;

  const tvClockComment = document.createElement("div");
  tvClockComment.className = "comet-tv-clock-comment";
  tvClockComment.style.cssText = `
    min-height: 22px !important;
    max-width: 560px !important;
    padding: 0 10px !important;
    color: #ffd180 !important;
    font: 700 clamp(14px, 1.9vw, 17px)/1.4 "Courier New", Courier, monospace !important;
    text-align: center !important;
    text-shadow: 0 0 12px rgba(255, 136, 26, 0.45) !important;
  `;

  const tvClockControls = document.createElement("div");
  tvClockControls.className = "comet-tv-clock-controls";
  tvClockControls.style.cssText = `
    display: flex !important;
    flex-wrap: wrap !important;
    justify-content: center !important;
    gap: 8px !important;
  `;

  const tvCasinoPanel = document.createElement("div");
  tvCasinoPanel.className = "comet-tv-casino-panel";
  tvCasinoPanel.style.cssText = `
    position: relative !important;
    z-index: 2 !important;
    margin: auto 0 !important;
    display: none;
    flex-direction: column !important;
    align-items: center !important;
    gap: 14px !important;
    padding: 16px !important;
    border: 2px solid rgba(255, 140, 26, 0.55) !important;
    border-radius: 16px !important;
    background: rgba(18, 8, 2, 0.88) !important;
    box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.85) !important;
    animation: cometCasinoSlideIn 260ms ease-out !important;
  `;

  const casinoReelsRow = document.createElement("div");
  casinoReelsRow.className = "comet-tv-casino-reels";
  casinoReelsRow.style.cssText = `
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    flex-wrap: wrap !important;
  `;

  const reelCells = [];
  for (let i = 0; i < 10; i += 1) {
    const cell = document.createElement("div");
    cell.textContent = "?";
    cell.style.cssText = `
      width: 34px !important;
      height: 48px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      border: 2px solid rgba(255, 150, 40, 0.65) !important;
      border-radius: 9px !important;
      background: rgba(8, 3, 1, 0.95) !important;
      color: #ffd180 !important;
      font: 700 20px/1 "Courier New", Courier, monospace !important;
      text-shadow: 0 0 12px rgba(255, 140, 26, 0.75) !important;
    `;
    reelCells.push(cell);
    casinoReelsRow.appendChild(cell);
  }

  const casinoActionsRow = document.createElement("div");
  casinoActionsRow.className = "comet-tv-casino-actions";
  casinoActionsRow.style.cssText = `
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 10px !important;
    flex-wrap: wrap !important;
  `;

  const casinoLeverBtn = document.createElement("button");
  casinoLeverBtn.type = "button";
  casinoLeverBtn.className = "comet-tv-casino-lever";
  casinoLeverBtn.textContent = "КРУТИТЬ";
  casinoLeverBtn.style.cssText = `
    padding: 10px 24px !important;
    border: 2px solid #ff9d3b !important;
    border-radius: 12px !important;
    background: linear-gradient(180deg, rgba(255, 136, 26, 0.34), rgba(120, 44, 0, 0.65)) !important;
    color: #fff0cc !important;
    font: 700 15px/1.1 "Courier New", Courier, monospace !important;
    letter-spacing: 0.16em !important;
    cursor: pointer !important;
    box-shadow: 0 0 16px rgba(255, 136, 26, 0.35) !important;
  `;

  const casinoBackTerminalBtn = document.createElement("button");
  casinoBackTerminalBtn.type = "button";
  casinoBackTerminalBtn.className = "comet-tv-casino-back";
  casinoBackTerminalBtn.textContent = "ТЕРМИНАЛ";
  casinoBackTerminalBtn.style.cssText = `
    padding: 10px 18px !important;
    border: 1px solid rgba(255, 140, 26, 0.65) !important;
    border-radius: 12px !important;
    background: rgba(20, 9, 2, 0.92) !important;
    color: #ffb85c !important;
    font: 700 13px/1.1 "Courier New", Courier, monospace !important;
    letter-spacing: 0.1em !important;
    cursor: pointer !important;
  `;

  const tvCodeInput = document.createElement("input");
  tvCodeInput.type = "text";
  tvCodeInput.className = "comet-tv-code-input";
  tvCodeInput.autocomplete = "off";
  tvCodeInput.style.cssText = `
    position: relative !important;
    z-index: 2 !important;
    width: 100% !important;
    padding: 12px 16px !important;
    border: 2px solid #090909 !important;
    border-radius: 10px !important;
    background: rgba(12, 5, 1, 0.78) !important;
    color: #ffb85c !important;
    font: 700 16px/1.2 "Courier New", Courier, monospace !important;
    letter-spacing: 0.12em !important;
    text-transform: uppercase !important;
    outline: none !important;
    transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, box-shadow 140ms ease !important;
  `;

  const tvBottomBar = document.createElement("div");
  tvBottomBar.className = "comet-tv-bottom-bar";
  tvBottomBar.style.cssText = `
    position: relative !important;
    z-index: 2 !important;
    display: none;
    justify-content: center !important;
    gap: 10px !important;
    padding-top: 6px !important;
  `;

  function makeTvBtn(label) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = label;
    btn.style.cssText = `
      padding: 7px 12px !important;
      border: 1px solid rgba(255, 140, 26, 0.55) !important;
      border-radius: 8px !important;
      background: rgba(20, 9, 2, 0.9) !important;
      color: #ffb85c !important;
      font: 700 12px/1.1 "Courier New", Courier, monospace !important;
      letter-spacing: 0.08em !important;
      cursor: pointer !important;
    `;
    return btn;
  }

  const tabTerminalBtn = makeTvBtn("ТЕРМИНАЛ");
  const tabClockBtn = makeTvBtn("ЧАСЫ");

  const shiftMinusMinBtn = makeTvBtn("-1");
  const shiftPlusMinBtn = makeTvBtn("+1");
  const shiftMinusHourBtn = makeTvBtn("-1Ч");
  const shiftPlusHourBtn = makeTvBtn("+1Ч");
  const shiftResetBtn = makeTvBtn("СИНХ");

  tvClockControls.appendChild(shiftMinusMinBtn);
  tvClockControls.appendChild(shiftPlusMinBtn);
  tvClockControls.appendChild(shiftMinusHourBtn);
  tvClockControls.appendChild(shiftPlusHourBtn);
  tvClockControls.appendChild(shiftResetBtn);

  tvClockPanel.appendChild(tvClockTime);
  tvClockPanel.appendChild(tvClockOffsetLabel);
  tvClockPanel.appendChild(tvClockComment);
  tvClockPanel.appendChild(tvClockControls);

  casinoActionsRow.appendChild(casinoLeverBtn);
  casinoActionsRow.appendChild(casinoBackTerminalBtn);

  tvCasinoPanel.appendChild(casinoReelsRow);
  tvCasinoPanel.appendChild(casinoActionsRow);

  tvBottomBar.appendChild(tabTerminalBtn);
  tvBottomBar.appendChild(tabClockBtn);

  tvCrtScreen.appendChild(ytHiddenSlot);
  tvCrtScreen.appendChild(tvScanBeam);
  tvCrtScreen.appendChild(tvErrorCross);
  tvCrtScreen.appendChild(tvMessageBox);
  tvCrtScreen.appendChild(tvClockPanel);
  tvCrtScreen.appendChild(tvCasinoPanel);
  tvCrtScreen.appendChild(tvCodeInput);
  tvCrtScreen.appendChild(tvBottomBar);
  tvFrame.appendChild(tvCrtScreen);
  tvOverlay.appendChild(tvFrame);
  document.body.appendChild(tvOverlay);

  let activeComet = null;
  let animationFrameId = null;
  let minutesElapsed = 0;
  let countdownInterval = null;
  let remainingSeconds = RIDDLE_TIME_SECONDS;
  let errorResetTimeout = null;
  let redirectTimeout = null;
  let tvMessageTimeout = null;
  let whisperAudioCtx = null;

  let breachActive = false;
  let breachDelayTimeout = null;
  let sliderStartTimeout = null;
  let eyeCountdownInterval = null;
  let eyeLoopRafId = null;
  let eyeHits = 0;
  let eyeSecondsLeft = 30;
  let lastCirclePos = null;
  let sliderPos = 0.5;
  let targetSliderPos = 0.5;
  let driftPhase = 0;
  let sliderMoving = false;
  let holdingSlider = false;
  let centerHoldMs = 0;
  const EYE_REQUIRED_HITS = 15;
  const EYE_TIME_LIMIT_SECONDS = 30;
  const EYE_CENTER_HOLD_REQUIRED_MS = 1800;

  let clockUnlocked = false;
  let clockTabUsedOnce = false;
  let activeTvTab = "terminal";
  let clockOffsetMs = 0;
  let clockTickInterval = null;
  let clockIdleInterval = null;
  let clockIdleStep = 0;

  let clockmakerStep = 0;
  let clockmakerCompleted = false;
  let clockmakerIdleTimer = null;
  let clockmakerIdleMinutes = 0;

  const CLOCKMAKER_LINES = [
    "Я часовщик.",
    "Я могу управлять временем.",
    "Хочешь ли ты присоединиться к уничтожению того, кто уничтожил мою вселенную, Коммандора?"
  ];
  const CLOCKMAKER_ACCEPT_TEXT =
    "Спасибо, воин. Он может появиться когда угодно. Жди сигнала.";
  const CLOCKMAKER_IDLE_PHRASES = [
    "Что ждёшь?",
    "Ну не настолько буквально ждать?",
    "У тебя сильно много свободного ВРЕМЕНИ?"
  ];

  let casinoOpen = false;
  let casinoSpinning = false;
  let casinoSpinInterval = null;
  let casinoStopTimeout = null;

  let awaitingGalacticYes = false;
  let awaitingBoyTooMuch = false;

  const REEL_LETTERS = "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ";

  function stopJuggernautSong() {
    ytHiddenSlot.innerHTML = "";
  }

  function playJuggernautSong() {
    stopJuggernautSong();

    const videoId =
      typeof window.CometSecrets?.juggernautVideoId === "string" &&
      window.CometSecrets.juggernautVideoId.trim()
        ? window.CometSecrets.juggernautVideoId.trim()
        : JUGGERNAUT_YOUTUBE_VIDEO_ID.trim();

    if (!videoId) return;

    const iframe = document.createElement("iframe");
    iframe.src =
      `https://www.youtube.com/embed/${encodeURIComponent(videoId)}` +
      `?autoplay=1&loop=1&playlist=${encodeURIComponent(videoId)}&controls=0&rel=0&playsinline=1`;
    iframe.allow = "autoplay; encrypted-media";
    iframe.style.cssText = `
      width: 1px !important;
      height: 1px !important;
      border: 0 !important;
      opacity: 0 !important;
    `;

    ytHiddenSlot.appendChild(iframe);
  }

  function clearBreachTimers() {
    if (breachDelayTimeout) {
      clearTimeout(breachDelayTimeout);
      breachDelayTimeout = null;
    }
    if (sliderStartTimeout) {
      clearTimeout(sliderStartTimeout);
      sliderStartTimeout = null;
    }
    if (eyeCountdownInterval) {
      clearInterval(eyeCountdownInterval);
      eyeCountdownInterval = null;
    }
    if (eyeLoopRafId) {
      cancelAnimationFrame(eyeLoopRafId);
      eyeLoopRafId = null;
    }
  }

  function stopEyeMinigame() {
    clearBreachTimers();
    sliderMoving = false;
    holdingSlider = false;
    centerHoldMs = 0;
    sliderPos = 0.5;
    targetSliderPos = 0.5;
    driftPhase = 0;
    lastCirclePos = null;
    eyeTargetsLayer.innerHTML = "";
    eyeMinigameOverlay.style.setProperty("display", "none", "important");
  }

  function clearBreachState() {
    stopEyeMinigame();
    breachActive = false;
    breachBanner.style.setProperty("display", "none", "important");
    tvOverlay.style.setProperty("background-color", "#110701", "important");
    tvOverlay.style.setProperty(
      "background-image",
      "linear-gradient(rgba(255, 115, 0, 0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 115, 0, 0.14) 1px, transparent 1px), radial-gradient(circle at center, rgba(255, 115, 0, 0.24) 0%, rgba(10, 4, 1, 0.96) 75%)",
      "important"
    );
  }

  function kickOutFromSite() {
    clearBreachState();
    closeTvView();
    try {
      window.location.replace("about:blank");
    } catch (_) {
      window.location.href = "about:blank";
    }
  }

  function pickNewCirclePosition(size) {
    const pad = 28;
    const bottomSafe = 110;
    const maxX = Math.max(pad + size + 10, window.innerWidth - pad - size);
    const maxY = Math.max(pad + size + 10, window.innerHeight - bottomSafe - size);

    for (let attempt = 0; attempt < 20; attempt += 1) {
      const x = pad + Math.random() * (maxX - pad);
      const y = pad + Math.random() * (maxY - pad);
      if (!lastCirclePos) return { x, y };
      const dist = Math.hypot(x - lastCirclePos.x, y - lastCirclePos.y);
      if (dist >= 110) return { x, y };
    }

    return {
      x: pad + Math.random() * (maxX - pad),
      y: pad + Math.random() * (maxY - pad)
    };
  }

  function spawnEyeTargetCircle() {
    if (eyeMinigameOverlay.style.display !== "flex") return;
    eyeTargetsLayer.innerHTML = "";

    const circle = document.createElement("button");
    circle.type = "button";
    const size = 50;
    const { x, y } = pickNewCirclePosition(size);
    lastCirclePos = { x, y };

    circle.style.cssText = `
      position: fixed !important;
      left: ${x}px !important;
      top: ${y}px !important;
      width: ${size}px !important;
      height: ${size}px !important;
      border-radius: 50% !important;
      border: 2px solid #ff7b7b !important;
      background: radial-gradient(circle, rgba(255, 42, 42, 0.95), rgba(110, 0, 0, 0.88)) !important;
      box-shadow: 0 0 22px rgba(255, 42, 42, 0.95) !important;
      cursor: pointer !important;
      z-index: 4 !important;
    `;

    circle.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      holdingSlider = true;
      updateTargetSliderFromClientX(e.clientX);
    });

    circle.addEventListener("click", (e) => {
      e.stopPropagation();
      circle.remove();
      eyeHits += 1;

      if (eyeHits < EYE_REQUIRED_HITS) {
        spawnEyeTargetCircle();
      }
    });

    eyeTargetsLayer.appendChild(circle);
  }

  function updateTargetSliderFromClientX(clientX) {
    const width = window.innerWidth || 1;
    const ratio = clientX / width;
    targetSliderPos = Math.max(0.06, Math.min(0.94, ratio));
  }

  eyeMinigameOverlay.addEventListener("pointerdown", (e) => {
    holdingSlider = true;
    updateTargetSliderFromClientX(e.clientX);
  });

  window.addEventListener("pointermove", (e) => {
    if (!holdingSlider || eyeMinigameOverlay.style.display !== "flex") return;
    updateTargetSliderFromClientX(e.clientX);
  });

  window.addEventListener("pointerup", () => {
    holdingSlider = false;
  });

  function checkEyeVictory() {
    if (eyeHits >= EYE_REQUIRED_HITS && centerHoldMs >= EYE_CENTER_HOLD_REQUIRED_MS) {
      clearBreachState();
      hideTvMessage();
      switchTvTab("terminal");
      return true;
    }
    return false;
  }

  function startEyeMinigame() {
    clearBreachTimers();
    eyeHits = 0;
    eyeSecondsLeft = EYE_TIME_LIMIT_SECONDS;
    lastCirclePos = null;
    sliderPos = 0.5;
    targetSliderPos = 0.5;
    driftPhase = 0;
    sliderMoving = false;
    holdingSlider = false;
    centerHoldMs = 0;

    eyeTimeText.textContent = `00:${String(eyeSecondsLeft).padStart(2, "0")}`;
    eyeSliderThumb.style.left = `${sliderPos * 100}%`;
    eyeMinigameOverlay.style.setProperty("display", "flex", "important");
    spawnEyeTargetCircle();

    sliderStartTimeout = setTimeout(() => {
      if (eyeMinigameOverlay.style.display === "flex") {
        sliderMoving = true;
      }
    }, 2000);

    let lastFrameTime = performance.now();
    function tickSlider(now) {
      if (eyeMinigameOverlay.style.display !== "flex") return;
      const dt = Math.min(50, now - lastFrameTime);
      lastFrameTime = now;
      const sec = dt / 1000;

      if (sliderMoving) {
        if (holdingSlider) {
          const followFactor = 1 - Math.exp(-8.5 * sec);
          sliderPos += (targetSliderPos - sliderPos) * followFactor;
        } else {
          driftPhase += sec * 1.35;
          const gentleWave = 0.5 + 0.34 * Math.sin(driftPhase);
          const driftFactor = 1 - Math.exp(-3.2 * sec);
          sliderPos += (gentleWave - sliderPos) * driftFactor;
        }
      }

      sliderPos = Math.max(0.05, Math.min(0.95, sliderPos));
      eyeSliderThumb.style.left = `${sliderPos * 100}%`;

      const inCenter = sliderPos >= 0.36 && sliderPos <= 0.64;
      if (inCenter && holdingSlider) {
        centerHoldMs += dt;
      } else if (!inCenter && !holdingSlider) {
        centerHoldMs = Math.max(0, centerHoldMs - dt * 0.35);
      }

      if (sliderMoving && !inCenter && (sliderPos <= 0.08 || sliderPos >= 0.92)) {
        kickOutFromSite();
        return;
      }

      if (checkEyeVictory()) return;
      eyeLoopRafId = requestAnimationFrame(tickSlider);
    }

    eyeLoopRafId = requestAnimationFrame(tickSlider);

    eyeCountdownInterval = setInterval(() => {
      eyeSecondsLeft -= 1;
      eyeTimeText.textContent = `00:${String(Math.max(0, eyeSecondsLeft)).padStart(2, "0")}`;
      if (eyeSecondsLeft <= 0) {
        kickOutFromSite();
      }
    }, 1000);
  }

  function triggerMainVillainBreach() {
    clearBreachState();
    breachActive = true;
    tvOverlay.style.setProperty("background-color", "#3d0202", "important");
    tvOverlay.style.setProperty(
      "background-image",
      "repeating-linear-gradient(0deg, rgba(255, 0, 0, 0.22) 0px, rgba(255, 0, 0, 0.22) 2px, transparent 2px, transparent 6px), radial-gradient(circle at center, rgba(255, 25, 25, 0.55) 0%, rgba(28, 0, 0, 0.97) 80%)",
      "important"
    );
    breachBanner.style.setProperty("display", "block", "important");

    breachDelayTimeout = setTimeout(() => {
      if (tvOverlay.style.display === "flex") {
        startEyeMinigame();
      }
    }, 7000);
  }

  function playWhisperSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!whisperAudioCtx) {
        whisperAudioCtx = new AudioCtx();
      }
      if (whisperAudioCtx.state === "suspended") {
        whisperAudioCtx.resume();
      }

      const now = whisperAudioCtx.currentTime;
      const duration = 2.6;
      const sampleCount = Math.floor(whisperAudioCtx.sampleRate * duration);
      const buffer = whisperAudioCtx.createBuffer(1, sampleCount, whisperAudioCtx.sampleRate);
      const data = buffer.getChannelData(0);

      for (let i = 0; i < sampleCount; i += 1) {
        const t = i / sampleCount;
        const syllableEnv = Math.pow(0.5 + 0.5 * Math.sin(t * Math.PI * 9), 2);
        const edgeFade = Math.sin(Math.min(1, t * 6) * (Math.PI / 2)) * Math.sin(Math.min(1, (1 - t) * 5) * (Math.PI / 2));
        data[i] = (Math.random() * 2 - 1) * syllableEnv * edgeFade;
      }

      const noiseSource = whisperAudioCtx.createBufferSource();
      noiseSource.buffer = buffer;

      const bandpass = whisperAudioCtx.createBiquadFilter();
      bandpass.type = "bandpass";
      bandpass.frequency.setValueAtTime(1650, now);
      bandpass.frequency.linearRampToValueAtTime(1150, now + duration * 0.55);
      bandpass.frequency.linearRampToValueAtTime(1500, now + duration);
      bandpass.Q.setValueAtTime(3.2, now);

      const gainNode = whisperAudioCtx.createGain();
      gainNode.gain.setValueAtTime(0.001, now);
      gainNode.gain.linearRampToValueAtTime(0.06, now + 0.35);
      gainNode.gain.exponentialRampToValueAtTime(0.0008, now + duration);

      noiseSource.connect(bandpass);
      bandpass.connect(gainNode);
      gainNode.connect(whisperAudioCtx.destination);

      noiseSource.start(now);
      noiseSource.stop(now + duration);
    } catch (_) {
      // Ignore audio errors when playback is blocked by browser policy
    }
  }

  function formatClockTime(date) {
    const hh = String(date.getHours()).padStart(2, "0");
    const mm = String(date.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function formatOffsetLabel(ms) {
    const totalMinutes = Math.round(ms / 60000);
    if (totalMinutes === 0) return "+0м";
    const sign = totalMinutes > 0 ? "+" : "-";
    const absMin = Math.abs(totalMinutes);
    const h = Math.floor(absMin / 60);
    const m = absMin % 60;
    return `${sign}${h}ч ${m}м`;
  }

  function stopClockIdleTimer() {
    if (clockIdleInterval) {
      clearInterval(clockIdleInterval);
      clockIdleInterval = null;
    }
    clockIdleStep = 0;
    tvClockComment.textContent = "";
  }

  function startClockIdleTimer() {
    stopClockIdleTimer();
    clockIdleInterval = setInterval(() => {
      if (tvOverlay.style.display !== "flex" || activeTvTab !== "clock") {
        stopClockIdleTimer();
        return;
      }
      tvClockComment.textContent =
        CLOCK_IDLE_PHRASES[clockIdleStep % CLOCK_IDLE_PHRASES.length];
      clockIdleStep += 1;
    }, ONE_MINUTE_MS);
  }

  function stopClockmakerIdleTimer() {
    if (clockmakerIdleTimer) {
      clearInterval(clockmakerIdleTimer);
      clockmakerIdleTimer = null;
    }
  }

  function startClockmakerIdleTimer() {
    stopClockmakerIdleTimer();
    clockmakerIdleMinutes = 0;

    clockmakerIdleTimer = setInterval(() => {
      if (clockmakerFullscreenOverlay.style.display !== "flex") {
        stopClockmakerIdleTimer();
        return;
      }

      clockmakerIdleMinutes += 1;

      if (clockmakerIdleMinutes <= CLOCKMAKER_IDLE_PHRASES.length) {
        clockmakerLineText.textContent = CLOCKMAKER_IDLE_PHRASES[clockmakerIdleMinutes - 1];
        clockmakerChoicesRow.style.setProperty("display", "none", "important");
        clockmakerDialogueWindow.style.cursor = "default";
      } else if (clockmakerIdleMinutes >= 4) {
        stopClockmakerIdleTimer();
        closeClockmakerFullscreen();
        switchTvTab("terminal");
      }
    }, ONE_MINUTE_MS);
  }

  function updateClockmakerView() {
    if (clockmakerCompleted) {
      clockmakerLineText.textContent = CLOCKMAKER_ACCEPT_TEXT;
      clockmakerChoicesRow.style.setProperty("display", "none", "important");
      clockmakerDialogueWindow.style.cursor = "default";
      return;
    }

    clockmakerLineText.textContent = CLOCKMAKER_LINES[clockmakerStep] || CLOCKMAKER_LINES[0];

    if (clockmakerStep < CLOCKMAKER_LINES.length - 1) {
      clockmakerChoicesRow.style.setProperty("display", "none", "important");
      clockmakerDialogueWindow.style.cursor = "pointer";
    } else {
      clockmakerChoicesRow.style.setProperty("display", "flex", "important");
      clockmakerDialogueWindow.style.cursor = "default";
    }
  }

  function closeClockmakerFullscreen() {
    stopClockmakerIdleTimer();
    clockmakerFullscreenOverlay.style.setProperty("display", "none", "important");
  }

  function openClockmakerFullscreen() {
    if (clockTabUsedOnce) return;
    clockTabUsedOnce = true;
    clockUnlocked = false;
    tvBottomBar.style.setProperty("display", "none", "important");
    stopClockLoop();
    closeCasinoMachine();
    clockmakerStep = 0;
    clockmakerCompleted = false;
    updateClockmakerView();
    clockmakerFullscreenOverlay.style.setProperty("display", "flex", "important");
    startClockmakerIdleTimer();
  }

  clockmakerTerminalBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeClockmakerFullscreen();
    switchTvTab("terminal");
  });

  clockmakerDialogueWindow.addEventListener("click", () => {
    if (clockmakerCompleted || clockmakerIdleMinutes > 0) return;
    if (clockmakerStep < CLOCKMAKER_LINES.length - 1) {
      clockmakerStep += 1;
      updateClockmakerView();
    }
  });

  acceptBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    stopClockmakerIdleTimer();
    clockmakerCompleted = true;
    updateClockmakerView();
  });

  declineBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    clockmakerStep = 0;
    clockmakerCompleted = false;
    updateClockmakerView();
    startClockmakerIdleTimer();
  });

  function renderClock() {
    const shiftedDate = new Date(Date.now() + clockOffsetMs);
    const formatted = formatClockTime(shiftedDate);
    tvClockTime.textContent = formatted;
    tvClockOffsetLabel.textContent = formatOffsetLabel(clockOffsetMs);

    if (formatted === "00:47" && !clockTabUsedOnce) {
      openClockmakerFullscreen();
    }
  }

  function startClockLoop() {
    stopClockLoop();
    renderClock();
    clockTickInterval = setInterval(renderClock, 1000);
    startClockIdleTimer();
  }

  function stopClockLoop() {
    stopClockIdleTimer();
    if (clockTickInterval) {
      clearInterval(clockTickInterval);
      clockTickInterval = null;
    }
  }

  function stopCasinoSpin() {
    if (casinoSpinInterval) {
      clearInterval(casinoSpinInterval);
      casinoSpinInterval = null;
    }
    if (casinoStopTimeout) {
      clearTimeout(casinoStopTimeout);
      casinoStopTimeout = null;
    }
    casinoSpinning = false;
    casinoLeverBtn.disabled = false;
  }

  function closeCasinoMachine() {
    stopCasinoSpin();
    casinoOpen = false;
    tvCasinoPanel.style.setProperty("display", "none", "important");
  }

  function openCasinoMachine() {
    stopClockLoop();
    closeClockmakerFullscreen();
    tvClockPanel.style.setProperty("display", "none", "important");
    tvCodeInput.style.setProperty("display", "none", "important");
    casinoOpen = true;
    tvCasinoPanel.style.setProperty("display", "flex", "important");
  }

  function pullCasinoLever() {
    if (casinoSpinning) return;
    casinoSpinning = true;
    casinoLeverBtn.disabled = true;
    hideTvMessage();

    casinoSpinInterval = setInterval(() => {
      for (const cell of reelCells) {
        const idx = Math.floor(Math.random() * REEL_LETTERS.length);
        cell.textContent = REEL_LETTERS[idx];
      }
    }, 65);

    casinoStopTimeout = setTimeout(() => {
      if (casinoSpinInterval) {
        clearInterval(casinoSpinInterval);
        casinoSpinInterval = null;
      }

      const fallbackPool = [
        "КИДАТЕЛЬ",
        "ГАЛАКТИК",
        "АУФ",
        "ПЕПЕЛ",
        "ЧАСОВЩИК",
        "СОН.ПОЖ.",
        "МР.ВСЕЛЕННАЯ",
        "ГЛАВНЫЙ ЗЛ."
      ];
      const prize =
        typeof window.CometSecrets?.spinCasino === "function"
          ? window.CometSecrets.spinCasino()
          : fallbackPool[Math.floor(Math.random() * fallbackPool.length)];

      const cleanLetters = prize
        .replace(/[^А-ЯЁA-Z]/gi, "")
        .toUpperCase()
        .slice(0, 10);
      for (let i = 0; i < reelCells.length; i += 1) {
        reelCells[i].textContent = cleanLetters[i] || "*";
      }

      showTvMessage(prize, TV_MESSAGE_HIDE_MS);
      casinoSpinning = false;
      casinoLeverBtn.disabled = false;
    }, 1150);
  }

  casinoLeverBtn.addEventListener("click", pullCasinoLever);
  casinoBackTerminalBtn.addEventListener("click", () => switchTvTab("terminal"));

  function setTabButtonStyle(btn, active) {
    btn.style.setProperty(
      "background",
      active ? "rgba(255, 136, 26, 0.28)" : "rgba(20, 9, 2, 0.9)",
      "important"
    );
    btn.style.setProperty("color", active ? "#ffe0a3" : "#ffb85c", "important");
  }

  function switchTvTab(tabName) {
    stopJuggernautSong();
    closeClockmakerFullscreen();
    closeCasinoMachine();

    if ((!clockUnlocked || clockTabUsedOnce) && tabName === "clock") {
      tabName = "terminal";
    }
    activeTvTab = tabName;

    if (clockUnlocked && !clockTabUsedOnce) {
      tvBottomBar.style.setProperty("display", "flex", "important");
    } else {
      tvBottomBar.style.setProperty("display", "none", "important");
    }

    setTabButtonStyle(tabTerminalBtn, activeTvTab === "terminal");
    setTabButtonStyle(tabClockBtn, activeTvTab === "clock");

    if (activeTvTab === "clock") {
      tvCodeInput.style.setProperty("display", "none", "important");
      tvClockPanel.style.setProperty("display", "flex", "important");
      startClockLoop();
    } else {
      stopClockLoop();
      tvClockPanel.style.setProperty("display", "none", "important");
      tvCodeInput.style.setProperty("display", "block", "important");
      setTimeout(() => tvCodeInput.focus(), 10);
    }
  }

  function adjustClock(deltaMs) {
    clockOffsetMs += deltaMs;
    renderClock();
  }

  shiftMinusMinBtn.addEventListener("click", () => adjustClock(-60 * 1000));
  shiftPlusMinBtn.addEventListener("click", () => adjustClock(60 * 1000));
  shiftMinusHourBtn.addEventListener("click", () => adjustClock(-3600 * 1000));
  shiftPlusHourBtn.addEventListener("click", () => adjustClock(3600 * 1000));
  shiftResetBtn.addEventListener("click", () => {
    clockOffsetMs = 0;
    renderClock();
  });

  tabTerminalBtn.addEventListener("click", () => switchTvTab("terminal"));
  tabClockBtn.addEventListener("click", () => switchTvTab("clock"));

  function hideTvMessage() {
    if (tvMessageTimeout) {
      clearTimeout(tvMessageTimeout);
      tvMessageTimeout = null;
    }
    tvMessageBox.textContent = "";
    tvMessageBox.style.setProperty("display", "none", "important");
  }

  function showTvMessage(payload, durationMs = TV_MESSAGE_HIDE_MS) {
    if (tvMessageTimeout) {
      clearTimeout(tvMessageTimeout);
      tvMessageTimeout = null;
    }

    if (payload && typeof payload === "object" && payload.html) {
      tvMessageBox.innerHTML = payload.html;
    } else {
      tvMessageBox.textContent = String(payload ?? "");
    }

    tvMessageBox.style.setProperty("display", "block", "important");

    if (durationMs > 0) {
      tvMessageTimeout = setTimeout(() => {
        hideTvMessage();
      }, durationMs);
    }
  }

  function resolveRedirectConfig(code) {
    const externalRedirects = window.CometSecrets?.redirects || {};
    const allRedirects = { ...REDIRECT_CODES, ...externalRedirects };
    const entry = allRedirects[code];
    if (!entry) return null;

    if (typeof entry === "string") {
      return { url: entry, message: "", delay: 700, newTab: false };
    }

    if (typeof entry === "object" && entry.url) {
      return {
        url: String(entry.url),
        message: entry.message || "",
        delay: typeof entry.delay === "number" ? entry.delay : 700,
        newTab: Boolean(entry.newTab)
      };
    }

    return null;
  }

  function performRedirect(cfg, code) {
    if (redirectTimeout) {
      clearTimeout(redirectTimeout);
      redirectTimeout = null;
    }

    if (cfg.message) {
      showTvMessage(cfg.message, 0);
    }

    document.dispatchEvent(
      new CustomEvent("comet:tv-code", { detail: { code, value: cfg.url, redirect: cfg } })
    );

    redirectTimeout = setTimeout(() => {
      if (cfg.newTab) {
        window.open(cfg.url, "_blank", "noopener,noreferrer");
      } else {
        window.location.href = cfg.url;
      }
    }, cfg.delay);
  }

  function getCurrentChance() {
    return Math.min(BASE_CHANCE * Math.pow(4, minutesElapsed), 1);
  }

  function resetChanceCounter() {
    minutesElapsed = 0;
  }

  function stopCountdown() {
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }
  }

  function formatTimer(sec) {
    const clean = Math.max(0, sec);
    return `00:${String(clean).padStart(2, "0")}`;
  }

  function openInputView() {
    removeComet();
    closeTvView();
    stopCountdown();

    remainingSeconds = RIDDLE_TIME_SECONDS;
    timerBox.textContent = formatTimer(remainingSeconds);
    statusText.textContent = "";
    input.value = "";

    screen.style.setProperty("display", "flex", "important");
    screen.classList.add("is-open");
    screen.setAttribute("aria-hidden", "false");
    setTimeout(() => input.focus(), 10);

    countdownInterval = setInterval(() => {
      remainingSeconds -= 1;
      timerBox.textContent = formatTimer(remainingSeconds);

      if (remainingSeconds <= 0) {
        stopCountdown();
        closeInputView();
      }
    }, 1000);
  }

  function closeInputView() {
    stopCountdown();
    input.value = "";
    statusText.textContent = "";
    screen.style.setProperty("display", "none", "important");
    screen.classList.remove("is-open");
    screen.setAttribute("aria-hidden", "true");
  }

  function resetTvVisualState() {
    if (errorResetTimeout) {
      clearTimeout(errorResetTimeout);
      errorResetTimeout = null;
    }
    tvErrorCross.style.setProperty("opacity", "0", "important");
    tvCrtScreen.style.setProperty("background-color", "#160902", "important");
    tvCrtScreen.style.setProperty(
      "box-shadow",
      "0 0 0 2px rgba(255, 140, 26, 0.45), inset 0 0 55px rgba(0, 0, 0, 0.95)",
      "important"
    );
    tvCodeInput.style.setProperty("background-color", "rgba(12, 5, 1, 0.78)", "important");
    tvCodeInput.style.setProperty("border-color", "#090909", "important");
    tvCodeInput.style.setProperty("color", "#ffb85c", "important");
    tvCodeInput.style.setProperty("box-shadow", "none", "important");
  }

  function triggerWrongCodeFlash() {
    resetTvVisualState();

    tvErrorCross.style.setProperty("opacity", "1", "important");
    tvCrtScreen.style.setProperty("background-color", "#6b0707", "important");
    tvCrtScreen.style.setProperty(
      "box-shadow",
      "0 0 0 3px #ff2a2a, inset 0 0 65px rgba(255, 20, 20, 0.75)",
      "important"
    );
    tvCodeInput.style.setProperty("background-color", "rgba(95, 8, 8, 0.92)", "important");
    tvCodeInput.style.setProperty("border-color", "#ff2a2a", "important");
    tvCodeInput.style.setProperty("color", "#ffd4d4", "important");
    tvCodeInput.style.setProperty("box-shadow", "0 0 18px rgba(255, 42, 42, 0.65)", "important");

    errorResetTimeout = setTimeout(() => {
      resetTvVisualState();
    }, 800);
  }

  function openTvView() {
    stopCountdown();
    screen.style.setProperty("display", "none", "important");
    screen.classList.remove("is-open");
    screen.setAttribute("aria-hidden", "true");

    awaitingGalacticYes = false;
    awaitingBoyTooMuch = false;
    stopJuggernautSong();
    closeClockmakerFullscreen();
    clearBreachState();
    resetTvVisualState();
    hideTvMessage();
    tvCodeInput.value = "";
    switchTvTab("terminal");
    tvOverlay.style.setProperty("display", "flex", "important");
    tvOverlay.setAttribute("aria-hidden", "false");
    setTimeout(() => tvCodeInput.focus(), 10);

    document.dispatchEvent(
      new CustomEvent("comet:unlock", { detail: { unlocked: true } })
    );
  }

  function closeTvView() {
    awaitingGalacticYes = false;
    awaitingBoyTooMuch = false;
    stopJuggernautSong();
    closeClockmakerFullscreen();
    clearBreachState();
    stopClockLoop();
    closeCasinoMachine();
    hideTvMessage();
    resetTvVisualState();
    tvOverlay.style.setProperty("display", "none", "important");
    tvOverlay.setAttribute("aria-hidden", "true");
  }

  function removeComet() {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
    if (activeComet) {
      activeComet.remove();
      activeComet = null;
    }
  }

  function spawnTrailParticle(x, y, angleDeg) {
    const particle = document.createElement("div");
    particle.className = "comet-trail-particle";
    particle.style.cssText = `
      position: fixed !important;
      left: ${x}px !important;
      top: ${y}px !important;
      width: 18px !important;
      height: 8px !important;
      border-radius: 999px !important;
      background: linear-gradient(90deg, rgba(124, 196, 255, 0.85), rgba(255, 255, 255, 0)) !important;
      box-shadow: 0 0 10px rgba(124, 196, 255, 0.65) !important;
      pointer-events: none !important;
      z-index: 2147483643 !important;
      opacity: 0.9 !important;
      transform: translate(-50%, -50%) rotate(${angleDeg}deg) scaleX(1) !important;
      transition: opacity 420ms ease-out, transform 420ms ease-out !important;
    `;
    skyLayer.appendChild(particle);

    requestAnimationFrame(() => {
      particle.style.setProperty("opacity", "0", "important");
      particle.style.setProperty(
        "transform",
        `translate(-50%, -50%) rotate(${angleDeg}deg) scaleX(0.25)`,
        "important"
      );
    });

    setTimeout(() => {
      particle.remove();
    }, 450);
  }

  function spawnComet() {
    resetChanceCounter();
    removeComet();

    const comet = document.createElement("div");
    comet.className = "comet-projectile";
    comet.style.cssText = `
      position: fixed !important;
      left: -80px !important;
      top: 120px !important;
      width: 34px !important;
      height: 34px !important;
      border-radius: 50% !important;
      background: #ffffff !important;
      box-shadow:
        0 0 20px #ffffff,
        0 0 44px #7cc4ff !important;
      cursor: pointer !important;
      pointer-events: auto !important;
      z-index: 2147483644 !important;
      display: block !important;
      opacity: 1 !important;
      visibility: visible !important;
      transform: translate(-50%, -50%) !important;
    `;
    skyLayer.appendChild(comet);
    activeComet = comet;

    const startX = -80;
    const startY = Math.random() * Math.max(window.innerHeight * 0.45, 120) + 40;
    const endX = window.innerWidth + 140;
    const endY = startY + (Math.random() * 200 + 80);
    const angleDeg = (Math.atan2(endY - startY, endX - startX) * 180) / Math.PI;
    const duration = COMET_DURATION_MS;
    const startTime = performance.now();
    let lastTrailTime = 0;

    comet.style.top = `${startY}px`;

    comet.addEventListener("click", (e) => {
      e.stopPropagation();
      openInputView();
    });

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const x = startX + (endX - startX) * progress;
      const y = startY + (endY - startY) * progress;

      comet.style.left = `${x}px`;
      comet.style.top = `${y}px`;

      if (now - lastTrailTime > 16) {
        spawnTrailParticle(x, y, angleDeg);
        lastTrailTime = now;
      }

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        removeComet();
      }
    }

    animationFrameId = requestAnimationFrame(step);
  }

  function verifyRiddleAnswer(rawValue) {
    if (typeof window.CometSecrets?.checkRiddle === "function") {
      return Boolean(window.CometSecrets.checkRiddle(rawValue));
    }
    const fallback = String.fromCharCode(
      1043, 1051, 1040, 1042, 1053, 1067, 1049, 32,
      1047, 1051, 1054, 1044, 1045, 1049
    );
    return rawValue.trim() === fallback;
  }

  function handleTvAction(actionName) {
    if (actionName === "unlockClockTab") {
      stopJuggernautSong();
      clockUnlocked = !clockTabUsedOnce;
      hideTvMessage();
      switchTvTab(clockUnlocked ? "clock" : "terminal");
      return true;
    }
    if (actionName === "openCasinoMachine") {
      stopJuggernautSong();
      hideTvMessage();
      openCasinoMachine();
      return true;
    }
    if (actionName === "playWhisperSound") {
      stopJuggernautSong();
      hideTvMessage();
      playWhisperSound();
      return true;
    }
    if (actionName === "playJuggernautSong") {
      hideTvMessage();
      playJuggernautSong();
      return true;
    }
    if (actionName === "triggerMainVillainBreach") {
      stopJuggernautSong();
      triggerMainVillainBreach();
      return true;
    }
    return false;
  }

  function applySecretOutcome(code, match) {
    if (!match) return;
    if (match.action !== "playJuggernautSong") {
      stopJuggernautSong();
    }
    if (typeof match.text === "string" && match.text) {
      showTvMessage(match.text, TV_MESSAGE_HIDE_MS);
    }
    if (match.action && handleTvAction(match.action)) {
      document.dispatchEvent(
        new CustomEvent("comet:tv-code", { detail: { code, action: match.action } })
      );
      return;
    }
    if (match.redirect) {
      performRedirect(match.redirect, code);
      return;
    }
    if (match.html) {
      showTvMessage({ html: match.html }, TV_MESSAGE_HIDE_MS);
    } else if (!match.text) {
      hideTvMessage();
    }
    if (match.promptYes) {
      awaitingGalacticYes = true;
    }
    if (match.promptTooMuch) {
      awaitingBoyTooMuch = true;
    }
    document.dispatchEvent(
      new CustomEvent("comet:tv-code", { detail: { code, value: match.text || match.html || "" } })
    );
  }

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const rawValue = input.value;
      if (verifyRiddleAnswer(rawValue)) {
        openTvView();
      } else {
        statusText.textContent = "";
        input.value = "";
      }
    } else if (e.key === "Escape") {
      closeInputView();
    }
  });

  tvCodeInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const rawInput = tvCodeInput.value.trim();
      const code = rawInput
        .toUpperCase()
        .replace(/[?!.…]+$/g, "")
        .trim();
      tvCodeInput.value = "";
      if (!code) return;

      stopJuggernautSong();

      if (awaitingGalacticYes) {
        awaitingGalacticYes = false;
        const isYes =
          typeof window.CometSecrets?.isYesCode === "function"
            ? window.CometSecrets.isYesCode(code)
            : code === "ДА";

        if (isYes) {
          const lore = window.CometSecrets?.galacticLoreText || "";
          if (lore) {
            showTvMessage(lore, TV_MESSAGE_HIDE_MS);
          }
          document.dispatchEvent(
            new CustomEvent("comet:tv-code", { detail: { code, value: lore } })
          );
          return;
        }
      }

      if (awaitingBoyTooMuch) {
        awaitingBoyTooMuch = false;
        const isTooMuch =
          typeof window.CometSecrets?.isTooMuchCode === "function"
            ? window.CometSecrets.isTooMuchCode(code)
            : code === "СЛИШКОМ МНОГО";

        if (isTooMuch) {
          const followUp = window.CometSecrets?.boyFollowUpText || "Значит для меня";
          showTvMessage(followUp, TV_MESSAGE_HIDE_MS);
          document.dispatchEvent(
            new CustomEvent("comet:tv-code", { detail: { code, value: followUp } })
          );
          return;
        }
      }

      const hiddenMatch = window.CometSecrets?.runTvCode?.(code);
      if (hiddenMatch) {
        applySecretOutcome(code, hiddenMatch);
        return;
      }

      const redirectCfg = resolveRedirectConfig(code);
      if (redirectCfg) {
        performRedirect(redirectCfg, code);
        return;
      }

      const externalCodes = window.CometSecrets?.VALID_CODES || {};
      const allCodes = { ...VALID_CODES, ...externalCodes };
      const customHandler = window.CometSecrets?.handlers?.[code];

      if (typeof customHandler === "function") {
        const result = customHandler(code);
        const text = typeof result === "string" ? result : (allCodes[code] || "");
        if (text) showTvMessage(text, TV_MESSAGE_HIDE_MS);
        document.dispatchEvent(
          new CustomEvent("comet:tv-code", { detail: { code, value: text } })
        );
      } else if (Object.prototype.hasOwnProperty.call(allCodes, code)) {
        const value = allCodes[code];
        if (value) showTvMessage(value, TV_MESSAGE_HIDE_MS);
        document.dispatchEvent(
          new CustomEvent("comet:tv-code", { detail: { code, value } })
        );
      } else if (
        typeof window.CometSecrets?.isProfanity === "function" &&
        window.CometSecrets.isProfanity(rawInput)
      ) {
        const reply =
          typeof window.CometSecrets?.pickProfanityReply === "function"
            ? window.CometSecrets.pickProfanityReply()
            : "Помой рот с мылом";
        showTvMessage(reply, TV_MESSAGE_HIDE_MS);
      } else {
        document.dispatchEvent(
          new CustomEvent("comet:tv-code-invalid", { detail: { code } })
        );
        triggerWrongCodeFlash();
      }
    } else if (e.key === "Escape") {
      if (casinoOpen || clockmakerFullscreenOverlay.style.display === "flex") {
        switchTvTab(activeTvTab);
      } else {
        closeTvView();
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && (tvOverlay.style.display === "flex" || clockmakerFullscreenOverlay.style.display === "flex")) {
      if (casinoOpen || clockmakerFullscreenOverlay.style.display === "flex") {
        switchTvTab(activeTvTab);
      } else {
        closeTvView();
      }
    }
  });

  setInterval(() => {
    const chance = getCurrentChance();
    minutesElapsed += 1;

    if (Math.random() < chance) {
      spawnComet();
    }
  }, ONE_MINUTE_MS);
})();