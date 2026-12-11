// 1. Navigation entre les onglets du bas
function switchTab(tabName, btn) {
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });
  document.querySelectorAll('.nav-item').forEach(nav => {
    nav.classList.remove('active');
  });

  const target = document.getElementById('tab-' + tabName);
  if (target) target.classList.add('active');
  if (btn) btn.classList.add('active');
}

// 2. Sélection de la plateforme dans le profil (PC / PS5 / XBOX)
function selectPlatform(btn) {
  document.querySelectorAll('.plat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// 3. Sélection générique de boutons (Carrière, Sprays, Identité)
function selectGroupBtn(btn, selector) {
  document.querySelectorAll(selector).forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// 4. Sous-onglets dans Carrière (Parties / Analyses / Coach)
function switchCareerSub(subName, btn) {
  document.querySelectorAll('.sub-view').forEach(view => view.classList.remove('active'));
  document.querySelectorAll('#tab-career .sub-tab-btn').forEach(b => b.classList.remove('active'));

  const target = document.getElementById('sub-' + subName);
  if (target) target.classList.add('active');
  if (btn) btn.classList.add('active');
}

// 5. Recherche d'un joueur (Pseudo#Tag)
function searchPlayer(btn) {
  const input = document.getElementById('player-input').value.trim();
  if (!input) return;

  btn.innerText = '⏳';
  setTimeout(() => {
    const parts = input.split('#');
    const name = parts[0] || 'Joueur';
    const tag = parts[1] ? '#' + parts[1] : '#EUW';

    document.getElementById('display-name').innerHTML = `${name} <span>${tag}</span>`;
    appState.riotId = `${name}${tag}`;
    appState.connected = true;

    const randomRR = Math.floor(Math.random() * 95) + 5;
    appState.rr = randomRR;
    document.getElementById('display-rr').innerText = randomRR + ' RR';
    document.getElementById('rr-bar').style.width = randomRR + '%';
    persistState();
    renderSessionUI();

    btn.innerText = '🔍';
  }, 500);
}

// 6. Simulation d'arrivée en partie (Bannière Stats)
let inGame = false;
function triggerGameAnim(banner) {
  inGame = !inGame;
  const title = document.getElementById('status-title');
  const sub = document.getElementById('status-sub');

  if (inGame) {
    banner.classList.add('in-game');
    title.innerText = 'PARTIE EN COURS • ASCENT';
    sub.innerText = 'Compétitif • Équipe moyenne : Diamant 2';
  } else {
    banner.classList.remove('in-game');
    title.innerText = 'En attente de partie';
    sub.innerText = 'Appuie pour simuler une arrivée en game';
  }
}

// 7. Sous-onglets dans Boutique (Quotidienne / Packs / Accessoires)
function switchStoreSub(subName, btn) {
  document.querySelectorAll('.store-view').forEach(view => view.classList.remove('active'));
  btn.parentElement.querySelectorAll('.sub-tab-btn').forEach(b => b.classList.remove('active'));

  const target = document.getElementById('store-' + subName);
  if (target) target.classList.add('active');
  if (btn) btn.classList.add('active');
}

// 8. Alertes Skins dans la Boutique (compteur 0/3)
function toggleWishlist(btn) {
  const activeBells = document.querySelectorAll('.bell-btn.active').length;
  if (!btn.classList.contains('active') && activeBells >= 3) {
    alert('Maximum 3 alertes skins atteintes !');
    return;
  }
  btn.classList.toggle('active');
  document.getElementById('wishlist-counter').innerText = document.querySelectorAll('.bell-btn.active').length + ' / 3';
}

// 9. Actualiser la boutique ou l'armurerie
function refreshStore(btn) {
  btn.innerText = '⏳ Sync...';
  setTimeout(() => {
    btn.innerText = '↻ Actualiser';
  }, 600);
}

// 10. Compte à rebours en direct de la boutique quotidienne
let storeSeconds = (4 * 3600) + (11 * 60) + 11;
setInterval(() => {
  if (storeSeconds > 0) {
    storeSeconds--;
    const h = String(Math.floor(storeSeconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((storeSeconds % 3600) / 60)).padStart(2, '0');
    const s = String(storeSeconds % 60).padStart(2, '0');
    const el = document.getElementById('store-countdown');
    if (el) el.innerText = `${h}h ${m}m ${s}s`;
  }
}, 1000);

// 11. Sous-onglets dans Armurerie (Armes / Sprays / Identité)
function switchArmorySub(subName, btn) {
  document.querySelectorAll('.armory-view').forEach(view => view.classList.remove('active'));
  btn.parentElement.querySelectorAll('.sub-tab-btn').forEach(b => b.classList.remove('active'));

  const target = document.getElementById('armory-' + subName);
  if (target) target.classList.add('active');
  if (btn) btn.classList.add('active');
}

// 12. Inspection rapide d'une arme équipée
function inspectWeapon(weapon, skin) {
  const currentSkin = skin || (document.getElementById('equipped-skin-' + weapon) ? document.getElementById('equipped-skin-' + weapon).innerText : 'Standard');
  alert(`Arme : ${weapon}\nSkin équipé : ${currentSkin}`);
}

// 13. Roue des sprays dans Armurerie
let activeSpraySlot = 1;
function selectSpraySlot(num, name, icon, el) {
  activeSpraySlot = num;
  document.querySelectorAll('.wheel-slot').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('slot-title').innerText = 'EMPLACEMENT ' + num;
  document.getElementById('slot-name').innerText = name.toUpperCase();
  document.getElementById('slot-icon').innerText = icon;
}

function equipSpray(name, icon) {
  const activeEl = document.querySelector('.wheel-slot.active');
  if (activeEl) activeEl.innerHTML = `<span>${activeSpraySlot}</span>${icon}`;
  document.getElementById('slot-name').innerText = name.toUpperCase();
  document.getElementById('slot-icon').innerText = icon;
}

function filterSprays() {
  const q = document.getElementById('spray-search').value.toLowerCase();
  document.querySelectorAll('#sprays-list .spray-card').forEach(card => {
    card.style.display = card.innerText.toLowerCase().includes(q) ? 'block' : 'none';
  });
}

// 14. Interrupteurs et cartes dans Identité
function toggleIdBadge(id, checked, onText, offText) {
  const el = document.getElementById(id);
  if (el) el.innerText = checked ? onText : offText;
}

function equipCard(name, icon) {
  document.getElementById('equipped-card-name').innerText = name.toUpperCase();
  const banner = document.querySelector('.id-banner-art');
  if (banner) banner.innerText = icon;
}

// 15. Copier le code d'un viseur pro
function copyCode(btn, code) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).catch(() => {});
  }
  const originalText = btn.innerText;
  btn.innerText = '✅ Copié !';
  setTimeout(() => {
    btn.innerText = originalText;
  }, 2000);
}

// 16. Simuler l'envoi du viseur vers le jeu
function sendCrosshairUI(btn, playerName) {
  const originalText = btn.innerText;
  btn.innerText = '🚀 Envoyé !';
  btn.style.background = '#10B981';
  setTimeout(() => {
    btn.innerText = originalText;
    btn.style.background = '';
  }, 2000);
}

// 17. Portail de connexion Riot Games (ouvert depuis Paramètres) & session en mémoire
const STORAGE_KEY = 'valthinks_state_v1';
const BACKEND_ENDPOINT = '';

const appState = {
  connected: false,
  riotId: 'Héraclès#mommy',
  rank: 'DIAMANT 1',
  rr: 68,
  token: '',
  customMessage: 'Connecte ton compte depuis Paramètres pour charger ton profil réel.',
  tempBan: null,
  partyCount: 1
};

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      Object.assign(appState, parsed, { token: '' });
    }
  } catch (e) {}
}

function persistState() {
  try {
    // Le jeton de session reste uniquement en mémoire et n'est jamais écrit dans localStorage
    const safeCopy = Object.assign({}, appState, { token: '' });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safeCopy));
  } catch (e) {}
}

function sendClientAction(actionName, payload) {
  if (!BACKEND_ENDPOINT || BACKEND_ENDPOINT.indexOf('https://') !== 0) {
    return Promise.resolve({ mode: 'local', action: actionName, hasToken: Boolean(appState.token) });
  }
  return fetch(BACKEND_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: actionName,
      riotId: appState.riotId,
      token: appState.token || null,
      payload: payload || {}
    })
  }).then(res => res.json()).catch(() => ({ mode: 'local-fallback', action: actionName }));
}

function renderSessionUI() {
  const parts = (appState.riotId || 'Joueur#EUW').split('#');
  const name = parts[0] || 'Joueur';
  const tag = '#' + (parts[1] || 'EUW');

  const displayNameEl = document.getElementById('display-name');
  if (displayNameEl) displayNameEl.innerHTML = `${name} <span>${tag}</span>`;

  const msgEl = document.getElementById('player-custom-msg');
  if (msgEl) msgEl.innerText = appState.customMessage;

  const rankEl = document.getElementById('display-rank');
  if (rankEl) rankEl.innerText = appState.rank;

  const rrEl = document.getElementById('display-rr');
  if (rrEl) rrEl.innerText = appState.rr + ' RR';

  const barEl = document.getElementById('rr-bar');
  if (barEl) barEl.style.width = Math.max(0, Math.min(100, appState.rr)) + '%';

  const modePill = document.getElementById('party-session-mode');
  if (modePill) {
    modePill.innerText = appState.token ? 'Mode : Token actif en session' : 'Mode : Simulation locale (aucun token)';
  }

  const riotBtn = document.getElementById('settings-riot-login-btn');
  if (riotBtn) {
    riotBtn.innerText = appState.connected ? `🎮 Connecté : ${appState.riotId} (Modifier)` : '🎮 Se connecter à Riot Games';
  }

  const infoEl = document.getElementById('settings-session-info');
  if (infoEl) {
    infoEl.innerText = appState.connected
      ? `Connecté : ${appState.riotId} • Token : ${appState.token ? 'Actif en mémoire (non stocké)' : 'Non renseigné'}`
      : 'Statut : Non connecté • Aucun token en session.';
  }

  const banBanner = document.getElementById('temp-ban-banner');
  const banDetail = document.getElementById('temp-ban-detail');
  if (banBanner && banDetail) {
    banBanner.style.display = appState.tempBan ? 'block' : 'none';
    banDetail.innerText = appState.tempBan || '';
  }

  updateHeaderRank(appState.rank);
}

function openAuthPortal() {
  const idInput = document.getElementById('auth-riot-id');
  const rankInput = document.getElementById('auth-rank');
  const rrInput = document.getElementById('auth-rr');
  const tokenInput = document.getElementById('auth-token');
  const msgInput = document.getElementById('auth-message');
  const acceptCb = document.getElementById('auth-accept-risks');

  if (idInput) idInput.value = appState.riotId;
  if (rankInput) rankInput.value = appState.rank;
  if (rrInput) rrInput.value = appState.rr;
  if (tokenInput) tokenInput.value = appState.token || '';
  if (msgInput) msgInput.value = appState.customMessage || '';
  if (acceptCb) acceptCb.checked = appState.connected;

  const portal = document.getElementById('auth-portal');
  if (portal) portal.classList.add('open');
}

function closeAuthPortal() {
  const portal = document.getElementById('auth-portal');
  if (portal) portal.classList.remove('open');
}

function saveAuthSession() {
  const acceptCb = document.getElementById('auth-accept-risks');
  if (acceptCb && !acceptCb.checked) {
    alert('Coche d\'abord la case de compréhension des risques avant de valider.');
    return;
  }

  const idVal = (document.getElementById('auth-riot-id')?.value || '').trim();
  const rankVal = (document.getElementById('auth-rank')?.value || '').trim();
  const rrVal = parseInt(document.getElementById('auth-rr')?.value, 10);
  const tokenVal = (document.getElementById('auth-token')?.value || '').trim();
  const msgVal = (document.getElementById('auth-message')?.value || '').trim();

  if (idVal) appState.riotId = idVal;
  if (rankVal) appState.rank = rankVal.toUpperCase();
  if (!isNaN(rrVal)) appState.rr = Math.max(0, Math.min(100, rrVal));
  appState.token = tokenVal;
  if (msgVal) appState.customMessage = msgVal;
  appState.connected = true;

  persistState();
  renderSessionUI();
  closeAuthPortal();
}

function clearAuthSession() {
  appState.connected = false;
  appState.token = '';
  persistState();
  renderSessionUI();
  closeAuthPortal();
}

function launchMatchFromApp() {
  if (appState.tempBan) {
    alert('Action bloquée : une restriction / ban temporaire est actif.');
    return;
  }
  sendClientAction('launch_match', {});
  const title = document.getElementById('status-title');
  const sub = document.getElementById('status-sub');
  if (title) title.innerText = appState.token ? 'PARTIE LANCÉE (TOKEN ACTIF)' : 'PARTIE EN COURS (SIMULATION)';
  if (sub) sub.innerText = appState.token ? 'Commande transmise avec le jeton de session' : 'Mode simulation locale';
}

function dodgeCurrentMatch() {
  appState.rr = Math.max(0, appState.rr - 3);
  appState.tempBan = 'Dodge détecté : pénalité temporaire de 5 min (-3 RR).';
  sendClientAction('dodge_match', { rrDelta: -3 });
  persistState();
  renderSessionUI();
}

function toggleTempBanTest() {
  appState.tempBan = appState.tempBan ? null : 'Bannissement temporaire actif : restriction de file pendant 15 min.';
  persistState();
  renderSessionUI();
}

function simulateMemberJoin() {
  if (appState.partyCount < 5) appState.partyCount++;
  const countEl = document.getElementById('party-count-text');
  const slotEl = document.getElementById('party-slot-counter');
  if (countEl) countEl.innerText = appState.partyCount;
  if (slotEl) slotEl.innerText = `${appState.partyCount} / 5`;
  sendClientAction('party_join', { partyCount: appState.partyCount });
}

function leaveParty() {
  appState.partyCount = 1;
  const countEl = document.getElementById('party-count-text');
  const slotEl = document.getElementById('party-slot-counter');
  if (countEl) countEl.innerText = '1';
  if (slotEl) slotEl.innerText = '1 / 5';
  sendClientAction('party_leave', {});
}

function launchRangeMode() {
  launchMatchFromApp();
}

function refreshAllData(btn) {
  if (!btn) return;
  const prev = btn.innerText;
  btn.innerText = '⏳ Sync...';
  sendClientAction('sync_all', {});
  renderSessionUI();
  setTimeout(() => { btn.innerText = prev; }, 600);
}

// 18. Changement de mode de jeu dans le Groupe
const gameModes = ['Unrated', 'Compétitif', 'Vélocité', 'Combat à mort', 'Spike Rush'];
let currentModeIdx = 0;
function cycleGameMode() {
  currentModeIdx = (currentModeIdx + 1) % gameModes.length;
  const mode = gameModes[currentModeIdx];
  document.getElementById('selected-mode-name').innerText = mode;
  document.getElementById('party-mode-badge').innerText = mode;
}

function inviteFriend() {
  const pseudo = prompt('Entre le Pseudo#Tag de ton ami à inviter :');
  if (pseudo) {
    alert(`Invitation envoyée à ${pseudo} !`);
    simulateMemberJoin();
  }
}

// 19. Recherche de partie (Trouver une partie / Annuler)
let isQueuing = false;
function toggleQueue(btn) {
  isQueuing = !isQueuing;
  const statusEl = document.getElementById('queue-status-text');
  const subEl = document.getElementById('queue-sub-text');
  const lobbyState = document.getElementById('party-state-text');

  if (isQueuing) {
    btn.innerText = 'ANNULER LA RECHERCHE';
    btn.style.background = '#1E293B';
    statusEl.innerText = 'EN FILE';
    statusEl.style.color = '#10B981';
    subEl.innerText = 'Recherche d’une partie en cours...';
    lobbyState.innerText = 'EN FILE D’ATTENTE';
  } else {
    btn.innerText = 'TROUVER UNE PARTIE';
    btn.style.background = '';
    statusEl.innerText = 'INACTIF';
    statusEl.style.color = '#FF4655';
    subEl.innerText = 'Prêt à entrer en file';
    lobbyState.innerText = 'DANS LE LOBBY';
  }
}

// 20. Panneaux dépliables File Auto & Sélection Auto d'Agent
function toggleAutoSection(bodyId) {
  const el = document.getElementById(bodyId);
  if (el) el.classList.toggle('open');
}

function activateAutoQueue(btn) {
  btn.classList.toggle('active');
  const active = btn.classList.contains('active');
  btn.innerText = active ? 'DÉSACTIVER' : 'ACTIVER';
  document.getElementById('auto-queue-summary').innerText = active ? 'File Auto armée et active' : 'Appuyez pour configurer';
}

function toggleFriendWatch(checkbox) {
  const box = document.getElementById('watch-friends-box');
  checkbox.closest('.cond-box').classList.toggle('active', checkbox.checked);
  if (box) box.style.display = checkbox.checked ? 'block' : 'none';
}

// 21. Bascule Toutes les cartes / Par carte
function switchAgentMode(mode, btn) {
  btn.parentElement.querySelectorAll('.sub-tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('agent-mode-all').style.display = mode === 'all' ? 'block' : 'none';
  document.getElementById('agent-mode-permap').style.display = mode === 'permap' ? 'block' : 'none';
}

// 22. Modale Classer les agents (Bordure bleue par défaut -> rouge si agents sélectionnés)
const rosterAgents = [
  { name: 'Chamber', icon: '🎯' }, { name: 'Clove', icon: '🦋' },
  { name: 'Jett', icon: '🌪️' }, { name: 'Reyna', icon: '👁️' },
  { name: 'Omen', icon: '👻' }, { name: 'Astra', icon: '🌌' },
  { name: 'Brimstone', icon: '🔥' }, { name: 'Harbor', icon: '🌊' },
  { name: 'Viper', icon: '🐍' }, { name: 'Iso', icon: '🛡️' },
  { name: 'Neon', icon: '⚡' }, { name: 'Phoenix', icon: '☀️' }
];

const savedMapAgents = {};
let editingMapId = '';
let tempAgentList = [];

function openAgentModal(mapId, mapLabel) {
  editingMapId = mapId;
  tempAgentList = [...(savedMapAgents[mapId] || [])];
  document.getElementById('modal-map-title').innerText = `Classer les agents • ${mapLabel}`;
  renderAgentModal();
  document.getElementById('agent-modal').classList.add('open');
}

function closeAgentModal() {
  document.getElementById('agent-modal').classList.remove('open');
}

function renderAgentModal() {
  const listEl = document.getElementById('modal-selected-list');
  listEl.innerHTML = tempAgentList.map((ag, idx) => `
    <div class="ranked-agent-row">
      <div><b>${idx + 1}</b> ${ag.icon} ${ag.name}</div>
      <div class="rank-row-btns">
        ${idx > 0 ? `<button onclick="moveAgentUp(${idx})">↑</button>` : ''}
        <button onclick="removeRankedAgent(${idx})">✕</button>
      </div>
    </div>
  `).join('');

  const gridEl = document.getElementById('modal-roster-grid');
  gridEl.innerHTML = rosterAgents.map(ag => {
    const isPicked = tempAgentList.some(item => item.name === ag.name);
    return `<div class="roster-item ${isPicked ? 'picked' : ''}" onclick="toggleRosterAgent('${ag.name}', '${ag.icon}')">${ag.icon}<br>${ag.name.toUpperCase()}</div>`;
  }).join('');
}

function toggleRosterAgent(name, icon) {
  const index = tempAgentList.findIndex(a => a.name === name);
  if (index > -1) {
    tempAgentList.splice(index, 1);
  } else if (tempAgentList.length < 5) {
    tempAgentList.push({ name, icon });
  }
  renderAgentModal();
}

function moveAgentUp(idx) {
  const temp = tempAgentList[idx - 1];
  tempAgentList[idx - 1] = tempAgentList[idx];
  tempAgentList[idx] = temp;
  renderAgentModal();
}

function removeRankedAgent(idx) {
  tempAgentList.splice(idx, 1);
  renderAgentModal();
}

function saveAgentModal() {
  savedMapAgents[editingMapId] = [...tempAgentList];
  const cardEl = document.getElementById('map-card-' + editingMapId);
  const badgesEl = document.getElementById('badges-' + editingMapId);

  if (tempAgentList.length > 0) {
    cardEl.classList.add('has-agents');
    badgesEl.innerHTML = tempAgentList.map((ag, idx) => `<div class="agent-mini-badge">${ag.icon}<span>${idx + 1}</span></div>`).join('');
  } else {
    cardEl.classList.remove('has-agents');
    badgesEl.innerHTML = '';
  }
  closeAgentModal();
}

// 23. Menu latéral Outils (bouton ☰)
function toggleToolsDrawer() {
  const dra
