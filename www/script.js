(function () {
  var STORAGE_KEY = 'valthinks_state_v1';

  var appState = {
    connected: false,
    riotId: 'Héraclès#mommy',
    rank: 'DIAMANT 1',
    rr: 68,
    token: '',
    customMessage: 'Connecte ton compte depuis Paramètres pour charger ton profil réel.',
    tempBan: null,
    lastDodgeNote: '',
    partyCount: 1,
    modeIndex: 0,
    modes: ['Unrated', 'Compétitif', 'Vélocité', 'Combat à mort'],
    inQueue: false
  };

  function clampPartyCount(val) {
    var n = parseInt(val, 10);
    if (isNaN(n) || n < 1) return 1;
    return Math.min(5, n);
  }

  function formatHeaderRank(rankText) {
    var clean = (rankText || '').toUpperCase().trim();
    if (!clean) return 'RANG';

    var match = clean.match(/^(FER|IRON|BRONZE|ARGENT|SILVER|OR|GOLD|PLATINE|PLATINUM|DIAMANT|DIAMOND|ASCENDANT|IMMORTEL|IMMORTAL|RADIANT)\s*([1-3])?$/);
    if (!match) {
      return clean.slice(0, 8);
    }

    var mapShort = {
      FER: 'FER',
      IRON: 'FER',
      BRONZE: 'BRONZE',
      ARGENT: 'ARGENT',
      SILVER: 'ARGENT',
      OR: 'OR',
      GOLD: 'OR',
      PLATINE: 'PLAT',
      PLATINUM: 'PLAT',
      DIAMANT: 'DIAM',
      DIAMOND: 'DIAM',
      ASCENDANT: 'ASC',
      IMMORTEL: 'IMMO',
      IMMORTAL: 'IMMO',
      RADIANT: 'RADIANT'
    };

    var base = mapShort[match[1]] || match[1].slice(0, 6);
    var tier = match[2] ? (' ' + match[2]) : '';
    return base + tier;
  }

  function loadSavedState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        appState = Object.assign({}, appState, parsed, {
          token: '',
          tempBan: null,
          partyCount: clampPartyCount(parsed.partyCount)
        });
      }
    } catch (e) {}
  }

  function persistState() {
    try {
      var safeCopy = Object.assign({}, appState, {
        token: '',
        tempBan: null,
        partyCount: clampPartyCount(appState.partyCount)
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(safeCopy));
    } catch (e) {}
  }

  function renderSessionUI() {
    appState.partyCount = clampPartyCount(appState.partyCount);

    var parts = (appState.riotId || 'Joueur#EUW').split('#');
    var name = parts[0] || 'Joueur';
    var tag = '#' + (parts[1] || 'EUW');

    var displayNameEl = document.getElementById('display-name');
    if (displayNameEl) displayNameEl.innerHTML = name + ' <span>' + tag + '</span>';

    var msgEl = document.getElementById('player-custom-msg');
    if (msgEl) msgEl.textContent = appState.customMessage;

    var rankEl = document.getElementById('display-rank');
    if (rankEl) rankEl.textContent = appState.rank;

    var headerLabel = document.getElementById('header-rank-label');
    if (headerLabel) headerLabel.textContent = formatHeaderRank(appState.rank);

    var rrEl = document.getElementById('display-rr');
    if (rrEl) rrEl.textContent = appState.rr + ' RR';

    var barEl = document.getElementById('rr-bar');
    if (barEl) barEl.style.width = Math.max(0, Math.min(100, appState.rr)) + '%';

    var riotBtn = document.getElementById('settings-riot-login-btn');
    if (riotBtn) {
      riotBtn.textContent = appState.connected ? ('🎮 Connecté : ' + appState.riotId) : '🎮 Se connecter à Riot Games';
    }

    var infoEl = document.getElementById('settings-session-info');
    if (infoEl) {
      infoEl.textContent = appState.connected
        ? ('Connecté : ' + appState.riotId + ' • Token : ' + (appState.token ? 'Actif en mémoire' : 'Non renseigné'))
        : 'Statut : Non connecté • Aucun token en session.';
    }

    var modePill = document.getElementById('party-session-mode');
    if (modePill) {
      modePill.textContent = appState.token ? 'Mode : Token actif en session' : 'Mode : Simulation locale (aucun token)';
    }

    var banBanner = document.getElementById('temp-ban-banner');
    var banDetail = document.getElementById('temp-ban-detail');
    if (banBanner && banDetail) {
      banBanner.style.display = appState.tempBan ? 'block' : 'none';
      banDetail.textContent = appState.tempBan || '';
    }

    var leaderName = document.getElementById('party-leader-name');
    var leaderTag = document.getElementById('party-leader-tag');
    if (leaderName) leaderName.textContent = name;
    if (leaderTag) leaderTag.textContent = tag;

    var c = document.getElementById('party-count-text');
    var s = document.getElementById('party-slot-counter');
    if (c) c.textContent = String(appState.partyCount);
    if (s) s.textContent = appState.partyCount + ' / 5';

    var modeName = appState.modes[appState.modeIndex % appState.modes.length] || 'Unrated';
    var selMode = document.getElementById('selected-mode-name');
    var badgeMode = document.getElementById('party-mode-badge');
    if (selMode) selMode.textContent = modeName;
    if (badgeMode) badgeMode.textContent = modeName;
  }

  window.switchTab = function (tabName, btn) {
    document.querySelectorAll('.tab-content').forEach(function (tab) {
      tab.classList.remove('active');
    });
    document.querySelectorAll('nav.bottom-nav .nav-item').forEach(function (nav) {
      nav.classList.remove('active');
    });
    var target = document.getElementById('tab-' + tabName);
    if (target) target.classList.add('active');
    if (btn && btn.classList) {
      btn.classList.add('active');
    } else {
      var matching = document.querySelector('nav.bottom-nav .nav-item[onclick*="\'' + tabName + '\'"]');
      if (matching) matching.classList.add('active');
    }
  };

  window.toggleToolsDrawer = function () {
    var drawer = document.getElementById('tools-drawer');
    if (drawer) drawer.classList.toggle('open');
  };

  window.openTool = function (toolName) {
    window.toggleToolsDrawer();
    document.querySelectorAll('.tab-content').forEach(function (tab) { tab.classList.remove('active'); });
    var badge = document.getElementById('dev-module-name');
    if (badge) badge.textContent = toolName;
    var devTab = document.getElementById('tab-dev');
    if (devTab) devTab.classList.add('active');
  };

  window.goBackFromDev = function () {
    window.switchTab('stats', document.querySelectorAll('nav.bottom-
lectorAll('nav.bottom-nav .nav-item')[1]);
  };

  window.openAuthPortal = function () {
    document.getElementById('auth-riot-id').value = appState.riotId;
    document.getElementById('auth-rank').value = appState.rank;
    document.getElementById('auth-rr').value = appState.rr;
    document.getElementById('auth-token').value = appState.token || '';
    document.getElementById('auth-message').value = appState.customMessage || '';
    document.getElementById('auth-accept-risks').checked = appState.connected;
    document.getElementById('auth-portal').classList.add('open');
  };

  window.closeAuthPortal = function () {
    document.getElementById('auth-portal').classList.remove('open');
  };

  window.saveAuthSession = function () {
    var cb = document.getElementById('auth-accept-risks');
    if (cb && !cb.checked) {
      alert('Coche d\'abord la case de compréhension des risques.');
      return;
    }
    var idVal = (document.getElementById('auth-riot-id').value || '').trim();
    var rankVal = (document.getElementById('auth-rank').value || '').trim();
    var rrVal = parseInt(document.getElementById('auth-rr').value, 10);
    var tokenVal = (document.getElementById('auth-token').value || '').trim();
    var msgVal = (document.getElementById('auth-message').value || '').trim();

    if (idVal) appState.riotId = idVal;
    if (rankVal) appState.rank = rankVal.toUpperCase();
    if (!isNaN(rrVal)) appState.rr = Math.max(0, Math.min(100, rrVal));
    appState.token = tokenVal;
    if (msgVal) appState.customMessage = msgVal;
    appState.connected = true;

    persistState();
    renderSessionUI();
    window.closeAuthPortal();
  };

  window.clearAuthSession = function () {
    appState.connected = false;
    appState.token = '';
    persistState();
    renderSessionUI();
    window.closeAuthPortal();
  };

  window.launchMatchFromApp = function () {
    var title = document.getElementById('status-title');
    var sub = document.getElementById('status-sub');
    if (title) title.textContent = appState.token ? 'PARTIE LANCÉE (TOKEN ACTIF)' : 'PARTIE EN COURS (SIMULATION)';
    if (sub) sub.textContent = appState.token ? 'Session active en mémoire' : 'Mode simulation locale';
    alert('Partie lancée en mode ' + (appState.token ? 'token actif.' : 'simulation locale.'));
  };

  window.dodgeCurrentMatch = function () {
    appState.rr = Math.max(0, appState.rr - 3);
    appState.tempBan = null;
    appState.lastDodgeNote = 'Dodge simulé (-3 RR). Un ban n\'est pas automatique et dépend d\'un seuil variable côté système.';
    persistState();
    renderSessionUI();
    alert(appState.lastDodgeNote);
  };

  window.toggleTempBanTest = function () {
    appState.tempBan = appState.tempBan ? null : 'Restriction temporaire de test activée manuellement.';
    renderSessionUI();
  };

  window.simulateMemberJoin = function () {
    if (appState.partyCount < 5) {
      appState.partyCount += 1;
    }
    persistState();
    renderSessionUI();
  };

  window.leaveParty = function () {
    appState.partyCount = 1;
    appState.inQueue = false;
    persistState();
    renderSessionUI();
  };

  window.cycleGameMode = function () {
    appState.modeIndex = (appState.modeIndex + 1) % appState.modes.length;
    persistState();
    renderSessionUI();
  };

  window.launchRangeMode = function () {
    window.launchMatchFromApp();
  };

  window.toggleQueue = function (btn) {
    appState.inQueue = !appState.inQueue;
    var qText = document.getElementById('queue-status-text');
    var qSub = document.getElementById('queue-sub-text');
    if (qText) {
      qText.textContent = appState.inQueue ? 'EN RECHERCHE' : 'INACTIF';
      qText.style.color = appState.inQueue ? '#4ade80' : '#FF4655';
    }
    if (qSub) qSub.textContent = appState.inQueue ? 'Recherche de partie en cours...' : 'Prêt à entrer en file';
    if (btn) btn.textContent = appState.inQueue ? 'ANNULER LA RECHERCHE' : 'TROUVER UNE PARTIE';
  };

  window.toggleAutoSection = function (id) {
    var el = document.getElementById(id);
    if (el) el.classList.toggle('open');
  };

  window.activateAutoQueue = function (btn) {
    var active = btn.classList.toggle('active');
    btn.textContent = active ? 'ACTIF' : 'ACTIVER';
    var sum = document.getElementById('auto-queue-summary');
    if (sum) sum.textContent = active ? 'File auto activée' : 'Appuyez pour configurer';
  };

  window.selectGroupBtn = function (btn, selector) {
    document.querySelectorAll(selector).forEach(function (b) { b.classList.remove('active'); });
    if (btn) btn.classList.add('active');
  };

  window.toggleFriendWatch = function (cb) {
    var box = document.getElementById('watch-friends-box');
    if (box) box.style.display = cb.checked ? 'block' : 'none';
  };

  window.switchAgentMode = function (mode, btn) {
    document.querySelectorAll('#auto-agent-body .sub-tab-btn').forEach(function (b) { b.classList.remove('active'); });
    if (btn) btn.classList.add('active');
    document.getElementById('agent-mode-all').style.display = mode === 'all' ? 'block' : 'none';
    document.getElementById('agent-mode-permap').style.display = mode === 'permap' ? 'block'
ap').style.display = mode === 'permap' ? 'block' : 'none';
  };

  var modalTempList = [];
  window.openAgentModal = function (key, label) {
    modalTempList = [];
    document.getElementById('modal-map-title').textContent = 'Classer les agents • ' + label;
    var roster = ['Jett', 'Reyna', 'Omen', 'Sova', 'Killjoy', 'Cypher', 'Raze', 'Phoenix', 'Viper'];
    var grid = document.getElementById('modal-roster-grid');
    grid.innerHTML = roster.map(function (ag) {
      return '<button type="button" class="roster-agent-btn" onclick="pickAgentItem(\'' + ag + '\', this)">' + ag + '</button>';
    }).join('');
    document.getElementById('modal-selected-list').textContent = 'Sélection : aucun';
    document.getElementById('agent-modal').classList.add('open');
  };

  window.pickAgentItem = function (ag, btn) {
    var idx = modalTempList.indexOf(ag);
    if (idx >= 0) {
      modalTempList.splice(idx, 1);
      btn.classList.remove('picked');
    } else if (modalTempList.length < 5) {
      modalTempList.push(ag);
      btn.classList.add('picked');
    }
    document.getElementById('modal-selected-list').textContent = modalTempList.length
      ? ('Ordre : ' + modalTempList.join(' → '))
      : 'Sélection : aucun';
  };

  window.closeAgentModal = function () {
    document.getElementById('agent-modal').classList.remove('open');
  };

  window.saveAgentModal = function () {
    window.closeAgentModal();
  };

  window.refreshAllData = function (btn) {
    if (!btn) return;
    var prev = btn.textContent;
    btn.textContent = '↻ Sync...';
    renderSessionUI();
    setTimeout(function () { btn.textContent = prev; }, 500);
  };

  window.selectPlatform = function (btn) {
    document.querySelectorAll('.plat-btn').forEach(function (b) { b.classList.remove('active'); });
    if (btn) btn.classList.add('active');
  };

  window.switchCareerSub = function (subName, btn) {
    document.querySelectorAll('.sub-view').forEach(function (v) { v.classList.remove('active'); });
    document.querySelectorAll('#tab-career .sub-tab-btn').forEach(function (b) { b.classList.remove('active'); });
    var target = document.getElementById('sub-' + subName);
    if (target) target.classList.add('active');
    if (btn) btn.classList.add('active');
  };

  window.switchStoreSub = function (subName, btn) {
    document.querySelectorAll('.store-view').forEach(function (v) { v.classList.remove('active'); });
    document.querySelectorAll('#tab-store .sub-tab-btn').forEach(function (b) { b.classList.remove('active'); });
    var target = document.getElementById('store-' + subName);
    if (target) target.classList.add('active');
    if (btn) btn.classList.add('active');
  };

  window.searchPlayer = function (btn) {
    var input = document.getElementById('player-input');
    if (!input || !input.value.trim()) return;
    var parts = input.value.trim().split('#');
    appState.riotId = (parts[0] || 'Joueur') + '#' + (parts[1] || 'EUW');
    appState.connected = true;
    persistState();
    renderSessionUI();
    if (btn) btn.textContent = '🔍';
  };

  window.triggerGameAnim = function () {
    var t = document.getElementById('status-title');
    var s = document.getElementById('status-sub');
    if (t) t.textContent = 'PARTIE EN COURS • ASCENT';
    if (s) s.textContent = 'Simulation active dans VALTHINKS';
  };

  window.inspectWeapon = function (weapon) {
    alert('Arme : ' + weapon);
  };

  window.copyCode = function (btn, code) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(function () {});
    }
    if (btn) {
      var prev = btn.textContent;
      btn.textContent = '✅ Copié !';
      setTimeout(function () { btn.textContent = prev; }, 1200);
    }
  };

  loadSavedState();
  renderSessionUI();
})();


