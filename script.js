/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   DJOLIBA A.C — TABLEAU DE BORD
   Script Principal
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

// ══════════════════════════════════════
// DATA — Joueurs
// ══════════════════════════════════════
const playersData = [
  // GARDIENS
  { id: 1,  name: "Boubacar Coulibaly", pos: "GK",  posLabel: "Gardien",    flag: "🇲🇱", nat: "Mali",    age: 28, num: 1,  status: "Disponible" },
  { id: 2,  name: "Mamadou Diarra",     pos: "GK",  posLabel: "Gardien",    flag: "🇲🇱", nat: "Mali",    age: 24, num: 16, status: "Disponible" },
  { id: 3,  name: "Oumar Traoré",       pos: "GK",  posLabel: "Gardien",    flag: "🇲🇱", nat: "Mali",    age: 22, num: 22, status: "Disponible" },
  // DÉFENSEURS
  { id: 4,  name: "Sekou Camara",       pos: "DEF", posLabel: "Défenseur",  flag: "🇲🇱", nat: "Mali",    age: 27, num: 2,  status: "Disponible" },
  { id: 5,  name: "Aliou Keïta",        pos: "DEF", posLabel: "Défenseur",  flag: "🇲🇱", nat: "Mali",    age: 25, num: 3,  status: "Disponible" },
  { id: 6,  name: "Ibrahim Sanogo",     pos: "DEF", posLabel: "Défenseur",  flag: "🇲🇱", nat: "Mali",    age: 29, num: 4,  status: "Blessé" },
  { id: 7,  name: "Moussa Sidibé",      pos: "DEF", posLabel: "Défenseur",  flag: "🇲🇱", nat: "Mali",    age: 26, num: 5,  status: "Disponible" },
  { id: 8,  name: "Lassana Diallo",     pos: "DEF", posLabel: "Défenseur",  flag: "🇲🇱", nat: "Mali",    age: 23, num: 6,  status: "Disponible" },
  { id: 9,  name: "Adama Touré",        pos: "DEF", posLabel: "Défenseur",  flag: "🇲🇱", nat: "Mali",    age: 30, num: 12, status: "Disponible" },
  { id: 10, name: "Cheick Koné",        pos: "DEF", posLabel: "Défenseur",  flag: "🇲🇱", nat: "Mali",    age: 24, num: 14, status: "Suspendu" },
  { id: 11, name: "Fousseyni Dembélé",  pos: "DEF", posLabel: "Défenseur",  flag: "🇬🇳", nat: "Guinée",  age: 27, num: 15, status: "Disponible" },
  // MILIEUX
  { id: 12, name: "Seydou Traoré",      pos: "MIL", posLabel: "Milieu",     flag: "🇲🇱", nat: "Mali",    age: 26, num: 7,  status: "Disponible" },
  { id: 13, name: "Boubacar Keïta",     pos: "MIL", posLabel: "Milieu",     flag: "🇲🇱", nat: "Mali",    age: 24, num: 8,  status: "Disponible" },
  { id: 14, name: "Youssouf Coulibaly", pos: "MIL", posLabel: "Milieu",     flag: "🇲🇱", nat: "Mali",    age: 28, num: 10, status: "Disponible" },
  { id: 15, name: "Hamidou Diarra",     pos: "MIL", posLabel: "Milieu",     flag: "🇲🇱", nat: "Mali",    age: 25, num: 11, status: "Disponible" },
  { id: 16, name: "Drissa Konaté",      pos: "MIL", posLabel: "Milieu",     flag: "🇬🇳", nat: "Guinée",  age: 27, num: 13, status: "Disponible" },
  { id: 17, name: "Bakary Sanogo",      pos: "MIL", posLabel: "Milieu",     flag: "🇲🇱", nat: "Mali",    age: 23, num: 17, status: "Blessé" },
  { id: 18, name: "Modibo Keïta",       pos: "MIL", posLabel: "Milieu",     flag: "🇲🇱", nat: "Mali",    age: 29, num: 18, status: "Disponible" },
  { id: 19, name: "Ousmane Diabaté",    pos: "MIL", posLabel: "Milieu",     flag: "🇸🇳", nat: "Sénégal", age: 26, num: 19, status: "Disponible" },
  { id: 20, name: "Cheick Traoré",      pos: "MIL", posLabel: "Milieu",     flag: "🇲🇱", nat: "Mali",    age: 22, num: 20, status: "Disponible" },
  { id: 21, name: "Mamadou Camara",     pos: "MIL", posLabel: "Milieu",     flag: "🇲🇱", nat: "Mali",    age: 27, num: 21, status: "Disponible" },
  // ATTAQUANTS
  { id: 22, name: "Moussa Konaté",      pos: "ATT", posLabel: "Attaquant",  flag: "🇲🇱", nat: "Mali",    age: 25, num: 9,  status: "Disponible" },
  { id: 23, name: "Ibrahim Coulibaly",  pos: "ATT", posLabel: "Attaquant",  flag: "🇲🇱", nat: "Mali",    age: 23, num: 23, status: "Disponible" },
  { id: 24, name: "Aliou Diallo",       pos: "ATT", posLabel: "Attaquant",  flag: "🇲🇱", nat: "Mali",    age: 27, num: 24, status: "Disponible" },
  { id: 25, name: "Souleymane Traoré",  pos: "ATT", posLabel: "Attaquant",  flag: "🇲🇱", nat: "Mali",    age: 24, num: 25, status: "Disponible" },
  { id: 26, name: "Bourama Kouyaté",    pos: "ATT", posLabel: "Attaquant",  flag: "🇬🇳", nat: "Guinée",  age: 26, num: 26, status: "Blessé" },
  { id: 27, name: "Lamine Sidibé",      pos: "ATT", posLabel: "Attaquant",  flag: "🇲🇱", nat: "Mali",    age: 22, num: 27, status: "Disponible" },
  { id: 28, name: "Fatoumata Keïta",    pos: "ATT", posLabel: "Attaquant",  flag: "🇲🇱", nat: "Mali",    age: 28, num: 28, status: "Disponible" }
];

// ══════════════════════════════════════
// DATA — Matchs
// ══════════════════════════════════════
const matchesData = [
  { date: "2026-05-03", opponent: "AS Real",        scoreHome: 2, scoreAway: 0, competition: "Championnat", venue: "Domicile", result: "win" },
  { date: "2026-05-08", opponent: "Stade Malien",   scoreHome: 1, scoreAway: 1, competition: "Championnat", venue: "Extérieur", result: "draw" },
  { date: "2026-05-13", opponent: "AS Mandé",       scoreHome: 3, scoreAway: 1, competition: "Championnat", venue: "Domicile", result: "win" },
  { date: "2026-05-18", opponent: "USFAS",          scoreHome: 0, scoreAway: 1, competition: "Championnat", venue: "Extérieur", result: "loss" },
  { date: "2026-05-22", opponent: "Onze Créateurs", scoreHome: 2, scoreAway: 0, competition: "Coupe du Mali", venue: "Domicile", result: "win" },
  { date: "2026-05-27", opponent: "AS Police",      scoreHome: 1, scoreAway: 0, competition: "Championnat", venue: "Domicile", result: "win" },
  { date: "2026-06-01", opponent: "AS Nigelec",     scoreHome: 2, scoreAway: 1, competition: "Championnat", venue: "Extérieur", result: "win" },
  { date: "2026-06-05", opponent: "AS Bakaridjan",  scoreHome: 3, scoreAway: 0, competition: "Championnat", venue: "Domicile", result: "win" },
  // Upcoming
  { date: "2026-06-08", opponent: "Stade Malien",   scoreHome: null, scoreAway: null, competition: "Championnat", venue: "Domicile", result: "upcoming" },
  { date: "2026-06-15", opponent: "USFAS",          scoreHome: null, scoreAway: null, competition: "Coupe du Mali", venue: "Extérieur", result: "upcoming" },
  { date: "2026-06-22", opponent: "AS Mandé",       scoreHome: null, scoreAway: null, competition: "Championnat", venue: "Domicile", result: "upcoming" },
  { date: "2026-06-29", opponent: "AS Real",        scoreHome: null, scoreAway: null, competition: "Championnat", venue: "Extérieur", result: "upcoming" }
];


// ══════════════════════════════════════
// NAVIGATION — SPA
// ══════════════════════════════════════
let currentPage = 'dashboard';
let chartsInitialized = false;
let financeChartInitialized = false;

function navigateTo(page) {
  currentPage = page;

  // Hide all sections
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));

  // Show target section
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  // Update nav items
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.page === page);
  });

  // Close mobile sidebar
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('active');

  // Initialize page-specific stuff
  if (page === 'dashboard' && !chartsInitialized) {
    setTimeout(initDashboardCharts, 200);
    chartsInitialized = true;
  }
  if (page === 'dashboard') {
    animateCounters();
    animateScorerBars();
  }
  if (page === 'effectif') {
    renderPlayers(playersData);
  }
  if (page === 'calendrier') {
    renderCalendar();
  }
  if (page === 'palmares') {
    animateCounters();
  }
  if (page === 'finances' && !financeChartInitialized) {
    setTimeout(initFinanceChart, 200);
    financeChartInitialized = true;
  }
}


// ══════════════════════════════════════
// SIDEBAR — Mobile
// ══════════════════════════════════════
document.getElementById('sidebarToggle').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarOverlay').classList.toggle('active');
});

document.getElementById('sidebarOverlay').addEventListener('click', () => {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('active');
});


// ══════════════════════════════════════
// DATE
// ══════════════════════════════════════
function setCurrentDate() {
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const now = new Date();
  const dateStr = now.toLocaleDateString('fr-FR', options);
  document.getElementById('currentDate').textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
}


// ══════════════════════════════════════
// ANIMATED COUNTERS
// ══════════════════════════════════════
function animateCounters() {
  const counters = document.querySelectorAll('.page-section.active .counter');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const duration = 1500;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    }
    requestAnimationFrame(update);
  });
}

// Scorer bars
function animateScorerBars() {
  setTimeout(() => {
    document.querySelectorAll('.scorer-bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.width + '%';
    });
  }, 400);
}


// ══════════════════════════════════════
// CHART.JS — Dashboard
// ══════════════════════════════════════
function initDashboardCharts() {
  // ── Match Results Bar Chart ──
  const matchCtx = document.getElementById('matchResultsChart');
  if (!matchCtx) return;

  const resultColors = {
    win: '#2E8B1E',
    draw: '#888888',
    loss: '#CC1E1E'
  };

  const last8 = matchesData.filter(m => m.result !== 'upcoming').slice(-8);

  new Chart(matchCtx, {
    type: 'bar',
    data: {
      labels: last8.map(m => {
        const parts = m.opponent.split(' ');
        return parts.length > 1 ? parts.slice(0, 2).join(' ') : m.opponent;
      }),
      datasets: [
        {
          label: 'Djoliba',
          data: last8.map(m => m.scoreHome),
          backgroundColor: last8.map(m => resultColors[m.result]),
          borderRadius: 6,
          borderSkipped: false,
          barPercentage: 0.6
        },
        {
          label: 'Adversaire',
          data: last8.map(m => m.scoreAway),
          backgroundColor: 'rgba(255,255,255,0.12)',
          borderRadius: 6,
          borderSkipped: false,
          barPercentage: 0.6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: '#A8C4A4',
            font: { family: 'Poppins', size: 11 },
            usePointStyle: true,
            pointStyle: 'circle'
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: '#6B8A68',
            font: { family: 'Poppins', size: 10 },
            maxRotation: 45
          }
        },
        y: {
          grid: { color: 'rgba(46,139,30,0.08)' },
          ticks: {
            color: '#6B8A68',
            font: { family: 'Poppins', size: 11 },
            stepSize: 1
          },
          beginAtZero: true
        }
      }
    }
  });

  // ── Squad Donut Chart ──
  const donutCtx = document.getElementById('squadDonutChart');
  if (!donutCtx) return;

  new Chart(donutCtx, {
    type: 'doughnut',
    data: {
      labels: ['Gardiens', 'Défenseurs', 'Milieux', 'Attaquants'],
      datasets: [{
        data: [3, 8, 10, 7],
        backgroundColor: ['#CC1E1E', '#2E8B1E', '#D4A017', '#FFFFFF'],
        borderColor: '#1A2E18',
        borderWidth: 3,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      cutout: '62%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: '#A8C4A4',
            font: { family: 'Poppins', size: 12 },
            usePointStyle: true,
            pointStyle: 'circle',
            padding: 16
          }
        }
      }
    }
  });
}


// ══════════════════════════════════════
// CHART.JS — Finances
// ══════════════════════════════════════
function initFinanceChart() {
  const ctx = document.getElementById('financeLineChart');
  if (!ctx) return;

  const months = ['Jan 2026', 'Fév 2026', 'Mar 2026', 'Avr 2026', 'Mai 2026', 'Juin 2026'];

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [
        {
          label: 'Revenus',
          data: [52, 48, 65, 58, 72, 90],
          borderColor: '#3AAF28',
          backgroundColor: 'rgba(58, 175, 40, 0.1)',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#3AAF28',
          pointRadius: 5,
          pointHoverRadius: 7
        },
        {
          label: 'Dépenses',
          data: [45, 52, 48, 55, 50, 57],
          borderColor: '#CC1E1E',
          backgroundColor: 'rgba(204, 30, 30, 0.1)',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#CC1E1E',
          pointRadius: 5,
          pointHoverRadius: 7
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: '#A8C4A4',
            font: { family: 'Poppins', size: 12 },
            usePointStyle: true,
            pointStyle: 'circle'
          }
        },
        tooltip: {
          callbacks: {
            label: function(ctx) {
              return ctx.dataset.label + ': ' + ctx.parsed.y + ' M FCFA';
            }
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(46,139,30,0.08)' },
          ticks: { color: '#6B8A68', font: { family: 'Poppins', size: 11 } }
        },
        y: {
          grid: { color: 'rgba(46,139,30,0.08)' },
          ticks: {
            color: '#6B8A68',
            font: { family: 'Poppins', size: 11 },
            callback: v => v + 'M'
          },
          beginAtZero: true
        }
      }
    }
  });
}


// ══════════════════════════════════════
// EFFECTIF — Render & Filter
// ══════════════════════════════════════
function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
}

function renderPlayers(players) {
  const grid = document.getElementById('playersGrid');
  const noResults = document.getElementById('noResults');

  if (players.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }
  noResults.style.display = 'none';

  grid.innerHTML = players.map((p, i) => {
    const posClass = p.pos.toLowerCase();
    const statusClass = p.status === 'Disponible' ? 'status-available' : p.status === 'Blessé' ? 'status-injured' : 'status-suspended';
    const statusIcon = p.status === 'Disponible' ? '✅' : p.status === 'Blessé' ? '🔴' : '🟡';

    return `
      <div class="player-card" style="animation-delay:${i * 0.04}s">
        <div class="player-number">${p.num}</div>
        <div class="player-avatar ${posClass}">${getInitials(p.name)}</div>
        <div class="player-name">${p.name}</div>
        <div class="player-position pos-${posClass}">${p.posLabel}</div>
        <div class="player-meta">
          <span>${p.flag} ${p.nat}</span>
          <span>•</span>
          <span>${p.age} ans</span>
        </div>
        <div class="player-status ${statusClass}">${statusIcon} ${p.status}</div>
        <div class="player-actions">
          <button class="btn-sm btn-view" onclick="alert('📋 Fiche de ${p.name}\\n\\nN°${p.num} — ${p.posLabel}\\n${p.flag} ${p.nat} — ${p.age} ans\\nStatut : ${p.status}')">
            <i class="fas fa-eye"></i> Voir
          </button>
          <button class="btn-sm btn-edit" onclick="alert('✏️ Modification de ${p.name} — Fonctionnalité à venir !')">
            <i class="fas fa-pen"></i> Modifier
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function filterPlayers() {
  const search = document.getElementById('playerSearch').value.toLowerCase();
  const posFilter = document.getElementById('filterPosition').value;
  const statusFilter = document.getElementById('filterStatus').value;
  const natFilter = document.getElementById('filterNationality').value;

  let filtered = playersData.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search);
    const matchPos = !posFilter || p.pos === posFilter;
    const matchStatus = !statusFilter || p.status === statusFilter;
    const matchNat = !natFilter || p.flag === natFilter;
    return matchSearch && matchPos && matchStatus && matchNat;
  });

  renderPlayers(filtered);
}


// ══════════════════════════════════════
// CALENDRIER
// ══════════════════════════════════════
let calendarMonth = 5; // June (0-indexed)
let calendarYear = 2026;

const monthNames = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
];
const dayNames = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

function changeMonth(dir) {
  calendarMonth += dir;
  if (calendarMonth > 11) { calendarMonth = 0; calendarYear++; }
  if (calendarMonth < 0) { calendarMonth = 11; calendarYear--; }
  renderCalendar();
}

function renderCalendar() {
  document.getElementById('calendarTitle').textContent = `${monthNames[calendarMonth]} ${calendarYear}`;

  const grid = document.getElementById('calendarGrid');
  const matchList = document.getElementById('matchListContainer');

  // Day headers
  let html = dayNames.map(d => `<div class="calendar-day-header">${d}</div>`).join('');

  // First day of month (0=Sunday in JS, we want Mon=0)
  const firstDay = new Date(calendarYear, calendarMonth, 1).getDay();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;
  const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(calendarYear, calendarMonth, 0).getDate();

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  // Get matches for this month
  const monthMatches = matchesData.filter(m => {
    const d = new Date(m.date);
    return d.getMonth() === calendarMonth && d.getFullYear() === calendarYear;
  });

  // Map of day -> match result
  const matchDayMap = {};
  monthMatches.forEach(m => {
    const day = new Date(m.date).getDate();
    matchDayMap[day] = m.result;
  });

  // Previous month filler
  for (let i = startOffset - 1; i >= 0; i--) {
    html += `<div class="calendar-day other-month">${daysInPrevMonth - i}</div>`;
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${calendarYear}-${String(calendarMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const isToday = dateStr === todayStr;
    const matchResult = matchDayMap[d];

    let dotHtml = '';
    if (matchResult) {
      dotHtml = `<span class="match-dot ${matchResult}"></span>`;
    }

    html += `<div class="calendar-day${isToday ? ' today' : ''}">${d}${dotHtml}</div>`;
  }

  // Next month filler
  const totalCells = startOffset + daysInMonth;
  const remaining = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
  for (let i = 1; i <= remaining; i++) {
    html += `<div class="calendar-day other-month">${i}</div>`;
  }

  grid.innerHTML = html;

  // ── Match List ──
  let listHtml = '';
  monthMatches.forEach(m => {
    const d = new Date(m.date);
    const dateFormatted = d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' });
    const score = m.result === 'upcoming' ? 'À venir' : `${m.scoreHome} - ${m.scoreAway}`;
    const resultClass = m.result === 'win' ? 'result-win' : m.result === 'draw' ? 'result-draw' : m.result === 'loss' ? 'result-loss' : 'result-upcoming';
    const resultLabel = m.result === 'win' ? 'Victoire' : m.result === 'draw' ? 'Nul' : m.result === 'loss' ? 'Défaite' : 'À venir';

    // Opponent initials for logo
    const initials = m.opponent.split(' ').map(w => w[0]).join('').substring(0, 2);
    const logoColors = {
      win: 'background:rgba(46,139,30,0.15);color:#3AAF28;border:2px solid #2E8B1E',
      draw: 'background:rgba(136,136,136,0.15);color:#AAA;border:2px solid #888',
      loss: 'background:rgba(204,30,30,0.15);color:#FF6666;border:2px solid #CC1E1E',
      upcoming: 'background:rgba(212,160,23,0.15);color:#D4A017;border:2px solid #D4A017'
    };

    listHtml += `
      <div class="match-list-item">
        <div class="djoliba-mini-logo">DJ</div>
        <div class="match-teams">
          DJOLIBA AC <span class="match-vs">vs</span> 
          <div class="match-opponent-logo" style="${logoColors[m.result]};width:32px;height:32px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700">${initials}</div>
          ${m.opponent}
        </div>
        <div class="match-score" style="color:${m.result === 'upcoming' ? 'var(--gold)' : 'var(--white)'}">${score}</div>
        <div class="match-meta-info">
          <div>${dateFormatted}</div>
          <div>${m.venue} • ${m.competition}</div>
          <span class="match-result-badge ${resultClass}">${resultLabel}</span>
        </div>
      </div>
    `;
  });

  if (monthMatches.length === 0) {
    listHtml = '<div class="no-results"><i class="fas fa-calendar-xmark"></i><p>Aucun match ce mois-ci</p></div>';
  }

  matchList.innerHTML = listHtml;
}


// ══════════════════════════════════════
// INIT
// ══════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  setCurrentDate();
  navigateTo('dashboard');
});
