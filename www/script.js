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
      riotBtn.textContent = appState.
