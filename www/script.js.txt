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
    
    const randomRR = Math.floor(Math.random() * 95) + 5;
    document.getElementById('display-rr').innerText = randomRR + ' RR';
    document.getElementById('rr-bar').style.width = randomRR + '%';
    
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
  alert(`Arme : ${weapon}\nSkin équipé : ${skin}`);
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
  document.querySelector('.id-banner-art').innerText = icon;
}

// 15. Copier le code d'un viseur pro
function copyCode(btn, code) {
  navigator.clipboard.writeText(code).then(() => {
    const originalText = btn.innerText;
    btn.innerText = '✅ Copié !';
    setTimeout(() => {
      btn.innerText = originalText;
    }, 2000);
  });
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

// 17. Simulation connexion Riot Games (Onglet Paramètres)
function connectRiot(btn) {
  btn.innerText = '⏳ Connexion à Riot SSO...';
  setTimeout(() => {
    btn.innerText = '✅ Compte Riot Connecté';
    btn.style.background = '#10B981';
  }, 1000);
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
  if (pseudo) alert(`Invitation envoyée à ${pseudo} !`);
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
  const drawer = document.getElementById('tools-drawer');
  if (drawer) drawer.classList.toggle('open');
}

let previousTabId = 'tab-stats';

function openTool(toolName) {
  toggleToolsDrawer();
  const currentActive = document.querySelector('.tab-content.active');
  if (currentActive && currentActive.id !== 'tab-dev') {
    previousTabId = currentActive.id;
  }
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
  document.getElementById('dev-module-name').innerText = toolName;
  document.getElementById('tab-dev').classList.add('active');
}

function goBackFromDev() {
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
  const prev = document.getElementById(previousTabId);
  if (prev) prev.classList.add('active');
}
// 24. Mise à jour automatique du badge de rang dans l'en-tête
function updateHeaderRank(rankName) {
  const pill = document.getElementById('header-rank-badge');
  const gem = document.getElementById('header-gem');
  const label = document.getElementById('header-rank-label');
  if (!pill || !gem || !label) return;

  const r = rankName.toUpperCase();
  label.innerText = r.replace('DIAMANT', 'DIA').replace('ASCENDANT', 'ASC').replace('IMMORTEL', 'IMMO').replace('RADIANT', 'RAD').replace('PLATINE', 'PLAT');

  if (r.includes('RADIANT')) {
    pill.style.borderColor = '#FEF08A';
    pill.style.background = 'rgba(254, 240, 138, 0.16)';
    gem.style.background = 'linear-gradient(135deg, #FEF9C3, #EAB308)';
    label.style.color = '#FEF08A';
  } else if (r.includes('IMMORTEL')) {
    pill.style.borderColor = '#FF4655';
    pill.style.background = 'rgba(255, 70, 85, 0.16)';
    gem.style.background = 'linear-gradient(135deg, #FCA5A5, #DC2626)';
    label.style.color = '#FECACA';
  } else if (r.includes('ASCENDANT')) {
    pill.style.borderColor = '#10B981';
    pill.style.background = 'rgba(16, 185, 129, 0.16)';
    gem.style.background = 'linear-gradient(135deg, #6EE7B7, #059669)';
    label.style.color = '#A7F3D0';
  } else {
    pill.style.borderColor = '#A855F7';
    pill.style.background = 'rgba(168, 85, 247, 0.14)';
    gem.style.background = 'linear-gradient(135deg, #E879F9, #9333EA)';
    label.style.color = '#E9D5FF';
  }
}


