const urlInput = document.getElementById('urlInput');
const customGameUrl = document.getElementById('customGameUrl');
const viewer = document.getElementById('viewer');
const gamesOverlay = document.getElementById('gamesOverlay');
const gamesToggle = document.getElementById('gamesToggle');

let historyList = ['https://example.com'];
let historyIndex = 0;

function isLikelyUrl(input) {
  return /^https?:\/\//i.test(input) || (/^[^\s]+\.[^\s]{2,}$/.test(input) && !input.includes(' '));
}

function handleInput() {
  const raw = urlInput.value.trim();
  if (!raw) return;

  if (isLikelyUrl(raw)) {
    const url = /^https?:\/\//i.test(raw) ? raw : 'https://' + raw;
    loadUrlInFrame(url);
  } else {
    const ddgUrl = 'https://duckduckgo.com/?q=' + encodeURIComponent(raw);
    window.open(ddgUrl, '_blank', 'noopener,noreferrer');
  }
}

function loadCustomGame() {
  const raw = customGameUrl.value.trim();
  if (!raw) return;
  const url = /^https?:\/\//i.test(raw) ? raw : 'https://' + raw;
  loadUrlInFrame(url);
}

function openDuckDuckGo() {
  window.open('https://duckduckgo.com/', '_blank', 'noopener,noreferrer');
}

function openCanva() {
  window.open('https://www.canva.com/', '_blank', 'noopener,noreferrer');
}

function openSkipVids() {
  window.open('https://duckduckgo.com/?q=skipvids', '_blank', 'noopener,noreferrer');
}

function loadUrlInFrame(url) {
  gamesOverlay.classList.remove('open');
  gamesToggle.classList.remove('active');

  if (historyList[historyIndex] !== url) {
    historyList = historyList.slice(0, historyIndex + 1);
    historyList.push(url);
    historyIndex++;
  }

  urlInput.value = url;
  viewer.src = url;
}

function toggleGames() {
  const isOpen = gamesOverlay.classList.toggle('open');
  gamesToggle.classList.toggle('active', isOpen);
}

function launchGame(url) {
  loadUrlInFrame(url);
}

function goBack() {
  if (historyIndex > 0) {
    historyIndex--;
    const url = historyList[historyIndex];
    urlInput.value = url;
    viewer.src = url;
    gamesOverlay.classList.remove('open');
    gamesToggle.classList.remove('active');
  }
}

function goForward() {
  if (historyIndex < historyList.length - 1) {
    historyIndex++;
    const url = historyList[historyIndex];
    urlInput.value = url;
    viewer.src = url;
    gamesOverlay.classList.remove('open');
    gamesToggle.classList.remove('active');
  }
}

function reloadSite() {
  viewer.src = viewer.src;
}

function openExternal() {
  const raw = urlInput.value.trim();
  const target = isLikelyUrl(raw)
    ? (/^https?:\/\//i.test(raw) ? raw : 'https://' + raw)
    : historyList[historyIndex];
  if (target) window.open(target, '_blank', 'noopener,noreferrer');
}

urlInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleInput();
});

customGameUrl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') loadCustomGame();
});