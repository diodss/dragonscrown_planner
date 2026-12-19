(function () {
  'use strict';

  var state = { classId: null, ranks: {} };
  var toastTimer = null;

  var ICONS = {
    clear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/>' +
      '<path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>' +
      '<path d="M10 11v6"/><path d="M14 11v6"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
    max: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m17 11-5-5-5 5"/><path d="m17 18-5-5-5 5"/></svg>'
  };

  var el = {
    spent: document.getElementById('spent'),
    maxSp: document.getElementById('maxSp'),
    pointsBox: document.querySelector('.points'),
    classList: document.getElementById('classList'),
    planner: document.getElementById('planner'),
    className: document.getElementById('className'),
    classSpent: document.getElementById('classSpent'),
    classSkills: document.getElementById('classSkills'),
    commonTitle: document.getElementById('commonTitle'),
    commonSpent: document.getElementById('commonSpent'),
    commonSkills: document.getElementById('commonSkills'),
    note: document.getElementById('requirementsNote'),
    reset: document.getElementById('resetBtn'),
    link: document.getElementById('linkBtn'),
    toast: document.getElementById('toast')
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function currentClass() {
    return APP_DATA.classes.find(function (c) { return c.id === state.classId; }) || null;
  }

  function allSkills() {
    var cls = currentClass();
    return cls ? cls.skills.concat(APP_DATA.common) : [];
  }

  function findSkill(id) {
    return allSkills().find(function (s) { return s.id === id; }) || null;
  }

  function rankOf(skill) {
    return state.ranks[skill.id] || 0;
  }

  function spentForSkill(skill) {
    var rank = rankOf(skill);
    var sum = 0;
    for (var i = 0; i < rank; i++) sum += Number(skill.ranks[i].sp) || 0;
    return sum;
  }

  function totalSpent() {
    return allSkills().reduce(function (sum, skill) { return sum + spentForSkill(skill); }, 0);
  }

  function categoryOtherRanks(skill) {
    return allSkills()
      .filter(function (s) { return s.type === skill.type && s.id !== skill.id; })
      .reduce(function (sum, s) { return sum + rankOf(s); }, 0);
  }

  function prerequisiteMet(skill, rank, otherRanks) {
    if (rank <= 0) return true;
    var req = skill.ranks[rank - 1];
    var other = typeof otherRanks === 'number' ? otherRanks : categoryOtherRanks(skill);
    return req.level <= APP_DATA.characterLevel && other >= req.cat;
  }

  function canBuyRank(skill, rank) {
    if (rank <= 0 || rank > skill.ranks.length) return false;
    var current = rankOf(skill);
    if (rank !== current + 1) {
      // generic check: cost of ranks up to target minus already spent
      var cost = 0;
      for (var i = 0; i < rank; i++) cost += Number(skill.ranks[i].sp) || 0;
      var spentWithoutSkill = totalSpent() - spentForSkill(skill);
      return prerequisiteMet(skill, rank) && (spentWithoutSkill + cost <= APP_DATA.maxSp);
    }
    var nextCost = Number(skill.ranks[rank - 1].sp) || 0;
    return prerequisiteMet(skill, rank) && (totalSpent() + nextCost <= APP_DATA.maxSp);
  }

  function isIllegal(skill) {
    var rank = rankOf(skill);
    return rank > 0 && (totalSpent() > APP_DATA.maxSp || !prerequisiteMet(skill, rank));
  }

  function rankWord(count) {
    return count === 1 ? 'rank' : 'ranks';
  }

  function groupLabel(type) {
    var labels = {
      Bow: 'Bow and Arrow',
      'Bow and arrow': 'Bow and Arrow',
      Item: 'Items',
      Tools: 'Tools',
      Supplemental: 'Supplemental',
      Common: 'Common',
      Attack: 'Attack',
      Defense: 'Defense',
      Support: 'Support',
      Ground: 'Ground',
      Air: 'Air',
      Special: 'Special'
    };
    return labels[type] || type;
  }

  function groupClass(type) {
    var key = String(type || 'other').toLowerCase();
    if (key === 'bow and arrow' || key === 'bow') return 'group-bow';
    if (key === 'tools' || key === 'item' || key === 'items') return 'group-item';
    if (key === 'supplemental' || key === 'support') {
      // keep support distinct color; supplemental gets its own
      if (key === 'supplemental') return 'group-supplemental';
      return 'group-support';
    }
    return 'group-' + key.replace(/[^a-z0-9]+/g, '-');
  }

  function requirementText(skill, req) {
    var level = 'Lv ' + req.level;
    if (req.cat <= 0) return level;
    return level + ' · ' + req.cat + ' ' + groupLabel(skill.type) + ' ' + rankWord(req.cat);
  }

  function groupStats(skills) {
    return skills.reduce(function (acc, skill) {
      acc.ranks += rankOf(skill);
      acc.sp += spentForSkill(skill);
      return acc;
    }, { ranks: 0, sp: 0 });
  }

  function setRank(id, value) {
    var skill = findSkill(id);
    if (!skill) return;
    var next = Math.max(0, Math.min(skill.ranks.length, value));
    if (next === 0) delete state.ranks[id];
    else state.ranks[id] = next;
    render();
    updateUrl();
  }

  function renderControls(skill, rank) {
    var max = skill.ranks.length;
    var name = escapeHtml(skill.name);
    return '' +
      '<div class="controls">' +
        '<button type="button" class="clear-button" data-action="clear" data-id="' + skill.id + '" aria-label="Clear points from ' + name + '" title="Clear"' + (rank === 0 ? ' disabled' : '') + '>' + ICONS.clear + '</button>' +
        '<button type="button" data-action="minus" data-id="' + skill.id + '" aria-label="Remove point from ' + name + '" title="Minus"' + (rank === 0 ? ' disabled' : '') + '>' + ICONS.minus + '</button>' +
        '<span class="points-value">' + rank + '</span>' +
        '<button type="button" data-action="plus" data-id="' + skill.id + '" aria-label="Add point to ' + name + '" title="Plus"' + (rank === max ? ' disabled' : '') + '>' + ICONS.plus + '</button>' +
        '<button type="button" class="max-button" data-action="max" data-id="' + skill.id + '" aria-label="Set ' + name + ' to max" title="Max"' + (rank === max ? ' disabled' : '') + '>' + ICONS.max + '</button>' +
      '</div>';
  }

  function renderEffects(skill, rank) {
    var rows = '<div class="effect-row effect-head"><span>Lv</span><span>SP</span><span>Req Rank</span><span>Req Lvl</span><span>Effect</span></div>';
    rows += skill.ranks.map(function (bonus, index) {
      var level = index + 1;
      var classes = 'effect-row';
      if (level <= rank) classes += ' active';
      if (level === rank) classes += ' current';
      return '<div class="' + classes + '">' +
        '<span class="rank">' + level + '</span>' +
        '<span class="sp-cost">' + escapeHtml(String(bonus.sp)) + '</span>' +
        '<span class="req-rank">' + escapeHtml(String(bonus.cat)) + '</span>' +
        '<span class="req-lvl">' + escapeHtml(String(bonus.level)) + '</span>' +
        '<span class="effect-text">' + escapeHtml(bonus.effect) + '</span></div>';
    }).join('');
    return rows;
  }

  function renderReqLine(skill, rank, illegal, isMaxed) {
    var currentReqRank = rank > 0 ? rank : 1;
    var currentReq = skill.ranks[currentReqRank - 1];
    var currentUnmet = rank > 0 && !prerequisiteMet(skill, rank);
    var currentInvalid = illegal || currentUnmet;
    var currentLabel = rank > 0 ? 'Requires' : 'Lv 1 requires';
    var currentClass = 'req-current' + (currentInvalid ? ' invalid' : '');
    if (isMaxed && !illegal) currentClass = 'req-current golden';

    var html = '<p class="req-line">' +
      '<span class="' + currentClass + '">' + currentLabel + ' ' + escapeHtml(requirementText(skill, currentReq)) + '</span>';

    if (!isMaxed) {
      var nextRank = rank + 1;
      var nextReq = skill.ranks[nextRank - 1];
      var nextBlocked = !canBuyRank(skill, nextRank);
      var nextClass = 'req-next' + (nextBlocked ? ' invalid' : '');
      html += '<span class="req-sep" aria-hidden="true">|</span>' +
        '<span class="' + nextClass + '">Next level requires ' + escapeHtml(requirementText(skill, nextReq)) + '</span>';
    }

    html += '</p>';
    return html;
  }

  function renderSkill(skill) {
    var rank = rankOf(skill);
    var illegal = isIllegal(skill);
    var isMaxed = rank >= skill.ranks.length;
    var maxedValid = isMaxed && !illegal;

    return '<article class="skill-card' + (illegal ? ' illegal' : '') + (maxedValid ? ' maxed-valid' : '') + '">' +
      '<div class="skill-left">' +
        '<h3 class="skill-name">' + escapeHtml(skill.name) + (maxedValid ? ' <span class="maxed-tag">MAX</span>' : '') + '</h3>' +
        '<img class="skill-image" src="' + escapeHtml(skill.image) + '" alt="' + escapeHtml(skill.name) + ' tarot card" loading="lazy">' +
        renderControls(skill, rank) +
      '</div>' +
      '<div class="skill-info">' +
        '<p class="desc">' + escapeHtml(skill.desc) + '</p>' +
        renderReqLine(skill, rank, illegal, isMaxed) +
        '<div class="effects">' + renderEffects(skill, rank) + '</div>' +
      '</div>' +
    '</article>';
  }

  function renderClassPicker() {
    el.classList.innerHTML = APP_DATA.classes.map(function (cls) {
      var selected = cls.id === state.classId;
      return '<button type="button" class="class-button' + (selected ? ' selected' : '') + '"' +
        ' data-class="' + cls.id + '" aria-pressed="' + selected + '">' +
        '<img src="' + escapeHtml(cls.image) + '" alt="' + escapeHtml(cls.name) + '" loading="lazy">' +
        '<span>' + escapeHtml(cls.name) + '</span>' +
      '</button>';
    }).join('');
  }

  function renderSkillGroups(skills) {
    var order = [];
    var groups = {};
    skills.forEach(function (skill) {
      var key = skill.type || 'Other';
      if (!groups[key]) {
        groups[key] = [];
        order.push(key);
      }
      groups[key].push(skill);
    });

    return order.map(function (type) {
      var list = groups[type];
      var stats = groupStats(list);
      return '<section class="skill-group ' + groupClass(type) + '">' +
        '<div class="group-head">' +
          '<h3 class="group-title">' + escapeHtml(groupLabel(type)) + '</h3>' +
          '<span class="group-meta">' + stats.ranks + ' ranks · ' + stats.sp + ' SP</span>' +
        '</div>' +
        '<div class="skill-list">' + list.map(renderSkill).join('') + '</div>' +
      '</section>';
    }).join('');
  }

  function render() {
    var cls = currentClass();
    var spent = totalSpent();

    el.spent.textContent = spent;
    el.maxSp.textContent = APP_DATA.maxSp;
    el.pointsBox.classList.toggle('over', spent > APP_DATA.maxSp);
    renderClassPicker();

    el.planner.hidden = !cls;
    if (!cls) return;

    var commonStats = groupStats(APP_DATA.common);

    el.className.textContent = cls.name + ' Skills';
    el.classSpent.textContent = spent + ' SP';
    el.commonSpent.textContent = commonStats.sp + ' SP';
    el.note.innerHTML = 'Requirements are informational: you can still spend points. ' +
      'SP cost is per rank (total spent uses SP). Category requirements count other skill ranks in that category. ' +
      'Assumes character Lv ' + APP_DATA.characterLevel + '; max ' + APP_DATA.maxSp +
      ' SP = 99 level SP + 56 quest SP. <strong>Red</strong> means an illegal rank or over-budget build.';
    el.classSkills.innerHTML = renderSkillGroups(cls.skills);
    el.commonSkills.innerHTML = renderSkillGroups(APP_DATA.common);
  }

  function buildUrl() {
    if (!state.classId) return location.pathname;
    var parts = allSkills().map(function (skill) {
      return rankOf(skill).toString(36);
    });
    while (parts.length && parts[parts.length - 1] === '0') parts.pop();
    var params = new URLSearchParams();
    params.set('c', state.classId);
    if (parts.length) params.set('b', parts.join(''));
    return location.pathname + '?' + params.toString();
  }

  function updateUrl() {
    try { history.replaceState(null, '', buildUrl()); } catch (err) { /* file:// fallback */ }
  }

  function loadFromUrl() {
    var params = new URLSearchParams(location.search);
    var classId = params.get('c');
    if (!APP_DATA.classes.some(function (c) { return c.id === classId; })) return;

    state.classId = classId;
    var encoded = params.get('b') || '';
    var skills = allSkills();
    for (var i = 0; i < encoded.length && i < skills.length; i++) {
      var value = parseInt(encoded[i], 36);
      if (!isNaN(value)) {
        value = Math.max(0, Math.min(skills[i].ranks.length, value));
        if (value > 0) state.ranks[skills[i].id] = value;
      }
    }
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.remove('show'); }, 1600);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast('Link copied'); }, fallback);
    } else {
      fallback();
    }

    function fallback() {
      var area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); showToast('Link copied'); }
      catch (err) { showToast('Copy failed'); }
      document.body.removeChild(area);
    }
  }

  document.addEventListener('click', function (event) {
    var classButton = event.target.closest('[data-class]');
    if (classButton) {
      var id = classButton.getAttribute('data-class');
      if (id === state.classId) return;
      if (state.classId && !confirm('Switch class? Your current build will be cleared.')) return;
      state.classId = id;
      state.ranks = {};
      render();
      updateUrl();
      return;
    }

    var control = event.target.closest('[data-action]');
    if (!control || control.disabled) return;
    var skill = findSkill(control.getAttribute('data-id'));
    if (!skill) return;

    var rank = rankOf(skill);
    var action = control.getAttribute('data-action');
    if (action === 'clear') setRank(skill.id, 0);
    if (action === 'minus') setRank(skill.id, rank - 1);
    if (action === 'plus') setRank(skill.id, rank + 1);
    if (action === 'max') setRank(skill.id, skill.ranks.length);
  });

  el.reset.addEventListener('click', function () {
    if (!confirm('Reset everything? Your class and all skill points will be cleared.')) return;
    state.classId = null;
    state.ranks = {};
    render();
    updateUrl();
  });

  el.link.addEventListener('click', function () {
    updateUrl();
    copyText(location.href);
  });

  loadFromUrl();
  render();
})();
