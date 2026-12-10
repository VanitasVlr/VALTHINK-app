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

// 7. Sous-onglets dans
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
    subEl.innerText =
