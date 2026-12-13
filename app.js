/* Cowbas® Hub — renderização, busca, filtros e copiar comando.
   Os dados vêm de js/data.js (window.SITE_DATA). */
(function () {
  'use strict';

  var D = window.SITE_DATA;
  if (!D) { console.error('SITE_DATA não encontrado. Verifique js/data.js'); return; }

  var $ = function (id) { return document.getElementById(id); };

  /* Helper para criar elementos sem innerHTML (evita injeção de HTML) */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else node.setAttribute(k, v === true ? '' : v);
    });
    (children || []).forEach(function (c) {
      if (c) node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }
  function extLink(href, cls, children) {
    return el('a', { href: href, class: cls, target: '_blank', rel: 'noopener noreferrer' }, children);
  }
  function normalize(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function encodeAssetPath(path) {
    var raw = String(path || '').trim();
    if (!raw) return '';
    if (/^(https?:\/\/|data:|blob:)/i.test(raw)) return raw;
    return raw.split('/').map(function (part) { return encodeURIComponent(part); }).join('/');
  }

  /* ---------- Brand / Logo & Favicon ---------- */
  var FALLBACK_FAVICON = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0d0f14"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="700" font-size="34">C</text></svg>'
  );

  function setFaviconHref(href) {
    var link = $('siteFavicon');
    if (!link) {
      link = document.createElement('link');
      link.id = 'siteFavicon';
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = href || FALLBACK_FAVICON;
  }

  function renderBrandLogo() {
    var logo = $('brandLogo');
    var avatarUrl = encodeAssetPath(D.profile && D.profile.avatar);
    if (!avatarUrl) {
      setFaviconHref(FALLBACK_FAVICON);
      return;
    }

    setFaviconHref(avatarUrl);

    if (!logo) return;
    var img = el('img', {
      src: avatarUrl,
      alt: D.profile.name || 'Cowbas',
      loading: 'eager',
      style: 'width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block;'
    });
    img.addEventListener('error', function () {
      logo.textContent = 'C';
      setFaviconHref(FALLBACK_FAVICON);
    });
    logo.textContent = '';
    logo.appendChild(img);
  }

  /* ---------- Hero ---------- */
  function renderHero() {
    $('heroSub').textContent = D.profile.subtitle;
    var actions = $('heroActions');
    actions.appendChild(extLink(D.links[0].url, 'btn btn--primary', ['▶ YouTube']));
    actions.appendChild(extLink(D.retroachievements.url, 'btn', ['🏆 RetroAchievements']));
    actions.appendChild(extLink(D.hall.url, 'btn', ['🥇 Hall dos Conquistadores']));

    var stats = $('heroStats');
    D.profile.stats.forEach(function (s) {
      stats.appendChild(el('li', {}, [el('strong', { text: s.value }), el('span', { text: s.label })]));
    });
  }

  /* ---------- Comandos ---------- */
  var state = {
    query: '',
    category: 'todos',
    voiceQuery: '',
    emotionQuery: '',
    basicQuery: '',
    voiceCmdQuery: '',
    memeQuery: '',
    filterQuery: '',
    modQuery: ''
  };
  var catLabel = {};
  D.categories.forEach(function (c) { catLabel[c.id] = c.label; });

  function renderFilters() {
    var box = $('cmdFilters');
    D.categories.forEach(function (c) {
      var b = el('button', { type: 'button', class: 'chip', 'data-cat': c.id, 'aria-pressed': c.id === state.category ? 'true' : 'false', text: c.label });
      b.addEventListener('click', function () {
        state.category = c.id;
        box.querySelectorAll('.chip').forEach(function (x) {
          x.setAttribute('aria-pressed', x.getAttribute('data-cat') === c.id ? 'true' : 'false');
        });
        renderCommands();
      });
      box.appendChild(b);
    });
  }

  function copyText(text, btn) {
    function done() {
      var old = btn.textContent;
      btn.textContent = 'Copiado!';
      btn.classList.add('copied');
      showToast('Copiado: ' + text);
      setTimeout(function () { btn.textContent = old; btn.classList.remove('copied'); }, 1500);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
    function fallback() {
      var ta = el('textarea', { 'aria-hidden': 'true' });
      ta.value = text;
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { showToast('Não foi possível copiar'); }
      document.body.removeChild(ta);
    }
  }

  var toastTimer;
  function showToast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 1600);
  }

  function renderCommands() {
    var grid = $('cmdGrid');
    grid.textContent = '';
    var q = normalize(state.query);
    var list = D.commands.filter(function (c) {
      var okCat = state.category === 'todos' || c.category === state.category;
      var hay = normalize(c.command + ' ' + c.desc + ' ' + (catLabel[c.category] || c.category));
      return okCat && (!q || hay.indexOf(q) !== -1);
    });

    list.forEach(function (c) {
      var btn = el('button', { type: 'button', class: 'btn btn--sm', 'aria-label': 'Copiar comando ' + c.command, text: 'Copiar' });
      btn.addEventListener('click', function () { copyText(c.command, btn); });
      grid.appendChild(el('article', { class: 'card cmd' }, [
        el('div', { class: 'cmd__head' }, [el('code', { class: 'cmd__code', text: c.command }), btn]),
        el('p', { class: 'cmd__desc', text: c.desc }),
        el('div', { class: 'cmd__foot' }, [el('span', { class: 'tag tag--' + c.category, text: catLabel[c.category] || c.category })])
      ]));
    });

    $('cmdCount').textContent = list.length + (list.length === 1 ? ' comando' : ' comandos');
    $('cmdEmpty').hidden = list.length !== 0;
  }

  function renderSimpleCommandSection(opts) {
     var grid = $(opts.gridId);
     if (!grid) return;
     grid.textContent = '';
     var q = normalize(opts.query);
   
     /* Aceita string ("!pix") ou objeto ({ command, desc }) */
     function toItem(raw) {
       if (raw && typeof raw === 'object') {
         return {
           command: raw.command,
           desc: raw.desc || opts.descBuilder(raw.command)
         };
       }
       return { command: raw, desc: opts.descBuilder(raw) };
     }
   
     var items = (opts.items || []).map(toItem).filter(function (it) {
       return !q || normalize(it.command + ' ' + it.desc).indexOf(q) !== -1;
     });
   
     items.forEach(function (it) {
       var btn = el('button', { type: 'button', class: 'btn btn--sm', 'aria-label': 'Copiar comando ' + it.command, text: 'Copiar' });
       btn.addEventListener('click', function () { copyText(it.command, btn); });
       grid.appendChild(el('article', { class: 'card cmd' }, [
         el('div', { class: 'cmd__head' }, [el('code', { class: 'cmd__code', text: it.command }), btn]),
         el('p', { class: 'cmd__desc', text: it.desc }),
         el('div', { class: 'cmd__foot' }, [el('span', { class: 'tag ' + opts.tagClass, text: opts.tagText })])
       ]));
     });
   
     var countEl = $(opts.countId);
     if (countEl) {
       countEl.textContent = items.length + (items.length === 1 ? ' ' + opts.singular : ' ' + opts.plural);
     }
     var emptyEl = $(opts.emptyId);
     if (emptyEl) emptyEl.hidden = items.length !== 0;
   }

  function renderBasicCommands() {
    renderSimpleCommandSection({
      gridId: 'basicGrid',
      countId: 'basicCount',
      emptyId: 'basicEmpty',
      query: state.basicQuery,
      items: D.basicCommands,
      singular: 'comando básico',
      plural: 'comandos básicos',
      tagClass: 'tag--info',
      tagText: 'Básico',
      descBuilder: function (cmd) { return 'Digite ' + cmd + ' no chat.'; }
    });
  }

  function renderVoiceCommands() {
    renderSimpleCommandSection({
      gridId: 'voiceCmdGrid',
      countId: 'voiceCmdCount',
      emptyId: 'voiceCmdEmpty',
      query: state.voiceCmdQuery,
      items: D.voiceCommands,
      singular: 'comando de voz',
      plural: 'comandos de voz',
      tagClass: 'tag--voz',
      tagText: 'Comando de Voz',
      descBuilder: function (cmd) { return 'Aciona o áudio ' + cmd + ' no chat.'; }
    });
  }

  function renderMemeCommands() {
    renderSimpleCommandSection({
      gridId: 'memeGrid',
      countId: 'memeCount',
      emptyId: 'memeEmpty',
      query: state.memeQuery,
      items: D.memeCommands,
      singular: 'meme disponível',
      plural: 'memes disponíveis',
      tagClass: 'tag--minigames',
      tagText: 'Memes',
      descBuilder: function (cmd) { return 'Dispara o meme ' + cmd + ' no chat.'; }
    });
  }

  function renderFilterCommands() {
    renderSimpleCommandSection({
      gridId: 'filterGrid',
      countId: 'filterCount',
      emptyId: 'filterEmpty',
      query: state.filterQuery,
      items: D.filterCommands,
      singular: 'filtro disponível',
      plural: 'filtros disponíveis',
      tagClass: 'tag--info',
      tagText: 'Filtro Webcam',
      descBuilder: function (cmd) { return 'Aplica o filtro de webcam ' + cmd + '.'; }
    });
  }

  function renderModCommands() {
    renderSimpleCommandSection({
      gridId: 'modGrid',
      countId: 'modCount',
      emptyId: 'modEmpty',
      query: state.modQuery,
      items: D.modCommands,
      singular: 'comando de moderador',
      plural: 'comandos de moderadores',
      tagClass: 'tag--minigames',
      tagText: 'Moderadores',
      descBuilder: function (cmd) { return 'Uso exclusivo de moderadores: ' + cmd + '.'; }
    });
  }

  /* ---------- Vozes de TTS ---------- */
  function renderVoices() {
    var grid = $('voiceGrid');
    if (!grid) return;
    grid.textContent = '';
    var q = normalize(state.voiceQuery);
    /* Aceita string ("lula") ou objeto ({ command, desc }) */
    var voices = (D.ttsVoices || []).map(function (raw) {
      if (raw && typeof raw === 'object') {
        var c = String(raw.command || '').replace(/^!/, '');
        return { command: '!' + c, desc: raw.desc || ('Digite !' + c + ' seguido da sua mensagem.') };
      }
      return { command: '!' + raw, desc: 'Digite !' + raw + ' seguido da sua mensagem.' };
    }).filter(function (v) {
      return !q || normalize(v.command + ' ' + v.desc).indexOf(q) !== -1;
    });

    voices.forEach(function (v) {
      var cmd = v.command;
      var btn = el('button', { type: 'button', class: 'btn btn--sm', 'aria-label': 'Copiar voz ' + cmd, text: 'Copiar' });
      btn.addEventListener('click', function () { copyText(cmd + ' ', btn); });
      grid.appendChild(el('article', { class: 'card cmd' }, [
        el('div', { class: 'cmd__head' }, [el('code', { class: 'cmd__code', text: cmd }), btn]),
        el('p', { class: 'cmd__desc', text: v.desc }),
        el('div', { class: 'cmd__foot' }, [el('span', { class: 'tag tag--voz', text: 'Voz TTS' })])
      ]));
    });

    var countEl = $('voiceCount');
    if (countEl) countEl.textContent = voices.length + (voices.length === 1 ? ' voz disponível' : ' vozes disponíveis');
    var emptyEl = $('voiceEmpty');
    if (emptyEl) emptyEl.hidden = voices.length !== 0;
  }

  /* ---------- Emoções de TTS ---------- */
  function renderEmotions() {
    var grid = $('emotionGrid');
    if (!grid) return;
    grid.textContent = '';
    var q = normalize(state.emotionQuery);
    var emotions = (D.ttsEmotions || []).filter(function (em) {
      var hay = normalize(em.id + ' ' + em.style + ' ' + em.example);
      return !q || hay.indexOf(q) !== -1;
    });

    emotions.forEach(function (em) {
      var prefix = '!cowbas ' + em.id;
      var btn = el('button', { type: 'button', class: 'btn btn--sm', 'aria-label': 'Copiar emoção ' + em.id, text: 'Copiar' });
      btn.addEventListener('click', function () { copyText(prefix + ' ', btn); });
      grid.appendChild(el('article', { class: 'card cmd' }, [
        el('div', { class: 'cmd__head' }, [el('code', { class: 'cmd__code', text: em.id }), btn]),
        el('p', { class: 'cmd__desc', text: em.style + ' · Ex.: ' + em.example }),
        el('div', { class: 'cmd__foot' }, [el('span', { class: 'tag tag--voz', text: 'Emoção' })])
      ]));
    });

    var countEl = $('emotionCount');
    if (countEl) countEl.textContent = emotions.length + (emotions.length === 1 ? ' emoção disponível' : ' emoções disponíveis');
    var emptyEl = $('emotionEmpty');
    if (emptyEl) emptyEl.hidden = emotions.length !== 0;
  }

  /* ---------- RetroAchievements ---------- */
  function renderLive(live) {
    var b = $('liveBadge');
    var on = !!(live && live.isLive);
    b.className = 'badge ' + (on ? 'badge--live' : 'badge--off');
    b.textContent = on ? '● ONLINE' : '● OFFLINE';
    b.href = on && live.videoUrl ? live.videoUrl : D.links[0].url + '/live';
    b.title = on ? 'Ao vivo agora no YouTube' : 'Canal offline no momento';
  }

  function achievementItem(a) {
    var badge = el('div', { class: 'ach__badge', 'aria-hidden': 'true' }, a.badge ? [el('img', { src: a.badge, alt: '', loading: 'lazy' })] : ['🏆']);
    var when = a.date ? ' · ' + formatDateTime(a.date) : '';
    var title = a.title + (a.hardcore ? ' (hardcore)' : '');
    return el('li', { class: 'ach' }, [
      badge,
      el('div', {}, [
        el('strong', { text: title }),
        el('span', { text: a.game + (a.console ? ' · ' + a.console : '') + when }),
        el('span', { text: a.description || '' })
      ]),
      el('span', { class: 'ach__pts', text: '+' + a.points })
    ]);
  }

  function formatDateTime(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(s || '');
    return m ? m[3] + '/' + m[2] + ' ' + m[4] + ':' + m[5] : '';
  }

  function renderRA() {
    var ra = D.retroachievements;
    $('raWrap').textContent = '';
    $('raGames').textContent = '';
    var avatar = el('div', { class: 'avatar', 'aria-hidden': 'true' }, ra.avatar ? [el('img', { src: ra.avatar, alt: '', loading: 'lazy' })] : [ra.user.charAt(0).toUpperCase()]);

    function kpi(v, l) { return el('div', { class: 'kpi' }, [el('strong', { text: v }), el('span', { text: l })]); }

    var profile = el('div', { class: 'card profile' }, [
      el('div', { class: 'profile__head' }, [avatar, el('div', {}, [el('h3', { text: ra.user }), el('small', { text: 'RetroAchievements' })])]),
      el('div', { class: 'kpis' }, [
        kpi(ra.summary.points, 'Pontos'),
        kpi(ra.summary.mastered, 'Masteries'),
        kpi(ra.summary.beaten, 'Zerados')
      ]),
      extLink(ra.url, 'btn btn--primary', ['Ver perfil completo ↗']),
      el('p', { class: 'updated', text: 'Atualizado em ' + formatDate(ra.updated) })
    ]);
    $('raWrap').appendChild(profile);

    var list = el('ul', { class: 'ach-list' });
    (ra.recentAchievements || []).slice(0, 4).forEach(function (a) { list.appendChild(achievementItem(a)); });
    if (!list.children.length) list.appendChild(el('li', { class: 'updated', text: 'Sem conquistas recentes para mostrar.' }));
    $('raWrap').appendChild(el('div', { class: 'card' }, [
      el('h3', { class: 'subhead', style: 'margin-top:0', text: '4 últimas conquistas' }),
      list
    ]));

    var games = $('raGames');
    var gamesList = (ra.recentGames && ra.recentGames.length) ? ra.recentGames : ra.featured;
    gamesList.forEach(function (g) {
      var pct = g.achievements ? Math.round((g.unlocked / g.achievements) * 100) : 0;
      var cover = el('div', { class: 'cover', 'aria-hidden': 'true' }, g.cover ? [el('img', { src: g.cover, alt: '', loading: 'lazy' })] : [g.title.charAt(0)]);
      var pills = [];
      if (g.status) pills.push(el('span', { class: 'pill pill--mastered', text: g.status }));
      if (g.rarity) pills.push(el('span', { class: 'pill pill--rare', text: g.rarity }));
      if (g.points) pills.push(el('span', { class: 'pill', text: '💰 ' + g.points + ' pts' }));
      if (g.retroPoints) pills.push(el('span', { class: 'pill', text: '💎 ' + g.retroPoints }));

      var bar = el('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(pct), 'aria-label': 'Progresso em ' + g.title }, [el('i', { style: 'width:' + pct + '%' })]);

      games.appendChild(el('article', { class: 'card game' }, [
        cover,
        el('div', {}, [
          el('h4', { text: g.title }),
          el('p', { class: 'game__meta', text: g.console }),
          el('div', { class: 'pills' }, pills),
          bar,
          el('div', { class: 'progress__label' }, [
            el('span', { text: g.unlocked + '/' + g.achievements + ' conquistas' }),
            el('span', { text: pct + '%' })
          ])
        ])
      ]));
    });
  }

  function formatDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? m[3] + '/' + m[2] + '/' + m[1] : (iso || '');
  }

  /* ---------- Hall ---------- */
  function renderHall() {
    var h = D.hall;
    var seal = el('div', { class: 'card seal' }, [
      el('div', { class: 'seal__icon', 'aria-hidden': 'true', text: '🏆' }),
      el('h3', { text: h.name }),
      el('p', { text: h.description }),
      extLink(h.url, 'btn btn--primary', ['Ver perfil no Hall ↗'])
    ]);
    var ul = el('ul', { class: 'milestones' });
    h.milestones.forEach(function (m) {
      ul.appendChild(el('li', {}, [
        el('span', { class: 'm-ico', 'aria-hidden': 'true', text: m.icon }),
        el('div', {}, [el('strong', { text: m.title }), el('span', { text: m.text })])
      ]));
    });
    var wrap = $('hallWrap');
    wrap.appendChild(seal);
    wrap.appendChild(el('div', { class: 'card' }, [el('h3', { class: 'subhead', style: 'margin-top:0', text: 'Marcos' }), ul]));
  }

  /* ---------- Links ---------- */
  function renderLinks(list, target) {
    var box = $(target);
    list.forEach(function (l) {
      box.appendChild(extLink(l.url, 'card link-card', [
        el('span', { class: 'link-card__title' }, [el('span', { 'aria-hidden': 'true', text: l.icon }), l.title]),
        el('span', { class: 'link-card__desc', text: l.desc }),
        el('span', { class: 'link-card__url', text: l.url.replace(/^https?:\/\//, '') })
      ]));
    });
  }

  /* ---------- Init ---------- */
  renderBrandLogo();
  renderHero();
  renderFilters();
  renderCommands();
  renderBasicCommands();
  renderVoiceCommands();
  renderMemeCommands();
  renderFilterCommands();
  renderModCommands();
  renderVoices();
  renderEmotions();
  renderRA();
  renderHall();
  renderLinks(D.links, 'linksGrid');
  renderLinks(D.playlists, 'playlistsGrid');
  $('year').textContent = new Date().getFullYear();

  /* Carrega data/status.json (atualizado de hora em hora pelo GitHub Actions).
     Se não existir ainda (ou abrir via file://), o site usa os valores de data.js. */
  fetch('data/status.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (s) {
      var ra = D.retroachievements;
      var r = s.ra || {};
      ['avatar', 'recentGames', 'recentAchievements'].forEach(function (k) { if (r[k] && r[k].length !== 0) ra[k] = r[k]; });
      ['points', 'mastered', 'beaten'].forEach(function (k) { if (r[k] !== undefined) ra.summary[k] = r[k]; });
      if (s.updatedAt) ra.updated = s.updatedAt.slice(0, 10);
      renderRA();
      renderLive(s.live);
    })
    .catch(function () { renderLive(null); });

  function bindSearch(inputId, stateKey, renderFn) {
    var input = $(inputId);
    if (!input) return;
    var t;
    input.addEventListener('input', function (e) {
      clearTimeout(t);
      var v = e.target.value;
      t = setTimeout(function () { state[stateKey] = v; renderFn(); }, 80);
    });
  }

  bindSearch('cmdSearch', 'query', renderCommands);
  bindSearch('basicSearch', 'basicQuery', renderBasicCommands);
  bindSearch('voiceCmdSearch', 'voiceCmdQuery', renderVoiceCommands);
  bindSearch('memeSearch', 'memeQuery', renderMemeCommands);
  bindSearch('filterSearch', 'filterQuery', renderFilterCommands);
  bindSearch('modSearch', 'modQuery', renderModCommands);
  bindSearch('voiceSearch', 'voiceQuery', renderVoices);
  bindSearch('emotionSearch', 'emotionQuery', renderEmotions);
})();
