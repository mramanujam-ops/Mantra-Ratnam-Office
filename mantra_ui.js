(function () {
  var STUDIOS = [
    {
      id: 'lipidocs', badge: 'INDIC', title: 'LipiDocs', file: 'mantra_lipidocs.html',
      sub: 'Offline multilingual docs', color: '#8b5cf6',
      svg: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>'
    },
    {
      id: 'lipislides', badge: 'DECKS', title: 'LipiSlides', file: 'mantra_lipislides.html',
      sub: 'Indic & English slides', color: '#06b6d4',
      svg: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
    },
    {
      id: 'ebook', badge: 'EBOOK', title: 'eBook Studio', file: 'mantra_ebook.html',
      sub: 'Books & formatted guides', color: '#d4a853',
      svg: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>'
    },
    {
      id: 'graphic', badge: 'DRAW', title: 'Graphic Studio', file: 'mantra_graphic.html',
      sub: 'Graphics & drawing canvas', color: '#ec4899',
      svg: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>'
    }
  ];

  var AI_TOOLS = [
    { name: 'Gemini',     url: 'https://gemini.google.com', cls: 'ai-gemini' },
    { name: 'Duck.ai',    url: 'https://duck.ai',           cls: '' },
    { name: 'DuckDuckGo', url: 'https://duckduckgo.com',    cls: '' },
    { name: 'ChatGPT',    url: 'https://chatgpt.com',       cls: '' },
    { name: 'Claude',     url: 'https://claude.ai',         cls: '' },
    { name: 'Photopea',   url: 'https://www.photopea.com',  cls: '' },
    { name: 'Excalidraw', url: 'https://excalidraw.com',    cls: '' }
  ];

  var loadedFrames = {};

  /* Global CorpUI v3.5 cursor-tracking specular spotlight */
  document.addEventListener('pointermove', function (e) {
    var el = (e.target && e.target.closest) ? e.target.closest('.mr-spotlight, .document-creation-item') : null;
    if (!el) return;
    var r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  function openStudio(studio) {
    var overlay = document.getElementById('mr-studio-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'mr-studio-overlay';
      overlay.innerHTML =
        '<div class="mr-st-bar">' +
          '<button type="button" class="mr-st-back" id="mr-st-back-btn">&#8592; Prism Home</button>' +
          '<div class="mr-st-center">' +
            '<img src="mantra_logo.png" alt="" class="mr-st-logo">' +
            '<span class="mr-st-active-name" id="mr-st-active-name"></span>' +
          '</div>' +
          '<select id="mr-st-switcher" class="mr-st-switcher" title="Switch Studio">' +
            STUDIOS.map(function (s) {
              return '<option value="' + s.id + '">' + s.title + '</option>';
            }).join('') +
          '</select>' +
        '</div>' +
        '<div class="mr-st-stage" id="mr-st-stage"></div>';
      document.body.appendChild(overlay);

      document.getElementById('mr-st-back-btn').addEventListener('click', function () {
        overlay.classList.remove('open');
      });
      document.getElementById('mr-st-switcher').addEventListener('change', function (e) {
        var found = STUDIOS.find(function (s) { return s.id === e.target.value; });
        if (found) openStudio(found);
      });
    }

    var stage = document.getElementById('mr-st-stage');
    if (!loadedFrames[studio.id]) {
      var iframe = document.createElement('iframe');
      iframe.src = studio.file;
      iframe.className = 'mr-st-frame';
      iframe.setAttribute('frameborder', '0');
      iframe.setAttribute('allow', 'clipboard-read; clipboard-write');
      stage.appendChild(iframe);
      loadedFrames[studio.id] = iframe;
    }

    Object.keys(loadedFrames).forEach(function (id) {
      loadedFrames[id].style.display = (id === studio.id) ? 'block' : 'none';
    });

    document.getElementById('mr-st-active-name').textContent = 'Prism Office  ·  ' + studio.title;
    document.getElementById('mr-st-switcher').value = studio.id;
    overlay.classList.add('open');
  }

  function openExternalTool(url) {
    try {
      var a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (e) {
      window.open(url, '_blank');
    }
  }

  function mountSidebarBrand() {
    var sidebar = document.querySelector('.main-column.col-left.tool-menu');
    if (!sidebar || document.getElementById('mr-sidebar-brand')) return;
    var brand = document.createElement('div');
    brand.id = 'mr-sidebar-brand';
    brand.className = 'mr-spotlight';
    brand.innerHTML =
      '<img src="mantra_logo.png" alt="Prism Office">' +
      '<div class="mr-sb-txt">' +
        '<div class="mr-sb-title">Prism Office</div>' +
        '<div class="mr-sb-sub">ENTERPRISE SUITE</div>' +
      '</div>';
    sidebar.insertBefore(brand, sidebar.firstChild);
  }

  function mountStudioRow() {
    var creationArea = document.getElementById('area-document-creation-grid');
    if (!creationArea || document.getElementById('mr-studio-section')) return;

    var sec = document.createElement('section');
    sec.id = 'mr-studio-section';

    var label = document.createElement('div');
    label.className = 'mr-section-eyebrow';
    label.innerHTML = '<span class="mr-eyebrow-dot"></span>INTEGRATED OFFLINE STUDIOS';
    sec.appendChild(label);

    var grid = document.createElement('div');
    grid.className = 'mr-studio-grid';

    STUDIOS.forEach(function (st) {
      var card = document.createElement('div');
      card.className = 'mr-studio-card mr-spotlight';
      card.setAttribute('data-studio', st.id);
      card.setAttribute('tabindex', '0');
      card.style.setProperty('--st-color', st.color);
      card.innerHTML =
        '<div class="mr-st-pill"><span>' + st.badge + '</span></div>' +
        '<div class="mr-st-icon-ring" style="color:' + st.color + '">' + st.svg + '</div>' +
        '<div class="mr-st-title">' + st.title + '</div>' +
        '<div class="mr-st-sub">' + st.sub + '</div>';
      card.addEventListener('click', function () { openStudio(st); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openStudio(st); }
      });
      grid.appendChild(card);
    });

    sec.appendChild(grid);
    creationArea.parentNode.insertBefore(sec, creationArea.nextSibling);
  }

  function mountAiDock() {
    var dnd = document.getElementById('area-dnd-file');
    if (!dnd || document.getElementById('mr-ai-dock')) return;
    var dockWrap = document.createElement('div');
    dockWrap.id = 'mr-ai-dock';
    dockWrap.className = 'mr-spotlight';

    var label = document.createElement('div');
    label.className = 'mr-ai-label';
    label.textContent = 'AI & CREATIVE WEB TOOLS';

    var pills = document.createElement('div');
    pills.className = 'mr-ai-pills';

    AI_TOOLS.forEach(function (tool) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mr-ai-pill ' + tool.cls;
      btn.title = 'Open ' + tool.name + ' in your default browser';
      btn.textContent = tool.name;
      btn.addEventListener('click', function () { openExternalTool(tool.url); });
      pills.appendChild(btn);
    });

    dockWrap.appendChild(label);
    dockWrap.appendChild(pills);
    dnd.parentNode.insertBefore(dockWrap, dnd.nextSibling);
  }

  /* Golden Embossed Founder Plaque & Prism Office Rebrand — ONLY inside the About modal */
  function buildGoldPlaque() {
    var wrap = document.createElement('div');
    wrap.id = 'mr-gold-plaque';
    wrap.className = 'mr-beam-spin';
    wrap.innerHTML =
      '<div class="mr-gold-inner">' +
        '<div class="mr-gold-om">&#2384;</div>' +
        '<div class="mr-gold-eyebrow">CONCEIVED &amp; CRAFTED BY</div>' +
        '<div class="mr-gold-name">SREE SRIMATH PRATIVADI BHAYANKARAM<br>MANTRARATNAM RAMANUJAM</div>' +
        '<div class="mr-gold-divider"></div>' +
        '<div class="mr-gold-meta"><strong>Prism Office</strong> &middot; Open-source enterprise suite (GNU AGPL-3.0)<br>' +
          'Built on Euro-Office &amp; ONLYOFFICE &middot; ' +
          '<a href="https://github.com/mramanujam-ops/Mantra-Ratnam-Office" target="_blank" rel="noopener noreferrer">Source Repository</a>' +
        '</div>' +
      '</div>';
    return wrap;
  }

  function replaceBrandTextInNode(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue) continue;
      if (node.parentNode && node.parentNode.closest && node.parentNode.closest('#mr-gold-plaque')) continue;
      if (node.nodeValue.indexOf('Mantra Ratnam Office') !== -1) {
        node.nodeValue = node.nodeValue.replace(/Mantra Ratnam Office/g, 'Prism Office');
      }
      if (node.nodeValue.indexOf('Welcome to Mantra Ratnam') !== -1) {
        node.nodeValue = node.nodeValue.replace(/Welcome to Mantra Ratnam!?/g, 'Welcome to Prism Office!');
      }
    }
    var links = root.querySelectorAll ? root.querySelectorAll('a[href*="Euro-Office/Mantra-Ratnam-Office"]') : [];
    for (var i = 0; i < links.length; i++) {
      links[i].href = links[i].href.replace('Euro-Office/Mantra-Ratnam-Office', 'mramanujam-ops/Mantra-Ratnam-Office');
    }
  }

  function findAboutModal() {
    var candidates = document.querySelectorAll('div, section, article');
    var best = null;
    var bestArea = Infinity;
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (el.id === 'mr-gold-plaque' || el.id === 'mr-studio-overlay') continue;
      var txt = el.textContent || '';
      if (txt.indexOf('GNU AGPL') === -1 || txt.indexOf('Ascensio System SIA') === -1) continue;
      var r = el.getBoundingClientRect();
      if (r.width >= 300 && r.width <= 900 && r.height >= 220) {
        var area = r.width * r.height;
        if (area < bestArea) {
          bestArea = area;
          best = el;
        }
      }
    }
    return best;
  }

  function mountAboutPlaque() {
    if (document.title && document.title.indexOf('Mantra Ratnam Office') !== -1) {
      document.title = document.title.replace(/Mantra Ratnam Office/g, 'Prism Office');
    }

    var modal = findAboutModal();
    if (!modal) return;

    // Style the modal container with CorpUI v3.5 frosted glass
    var dialog = modal;
    for (var up = 0; up < 3 && dialog.parentElement; up++) {
      var pr = dialog.parentElement.getBoundingClientRect();
      if (pr.width >= 320 && pr.width <= 820 && pr.height >= 260 && pr.height <= window.innerHeight * 0.95) {
        dialog = dialog.parentElement;
      } else {
        break;
      }
    }
    dialog.classList.add('mr-about-modal');

    // Rename "Mantra Ratnam Office" -> "Prism Office" inside the About dialog
    replaceBrandTextInNode(dialog);

    // Replace the generic white document icon next to the title with Prism Office logo
    if (!dialog.getAttribute('data-mr-logo-swapped')) {
      var icons = dialog.querySelectorAll('svg, img, .icon, [class*="logo"]');
      for (var k = 0; k < icons.length; k++) {
        var ic = icons[k];
        if (ic.closest && ic.closest('#mr-gold-plaque')) continue;
        var ir = ic.getBoundingClientRect();
        if (ir.width >= 24 && ir.width <= 72 && ir.height >= 24 && ir.height <= 72) {
          var img = document.createElement('img');
          img.src = 'mantra_logo.png';
          img.alt = 'Prism Office';
          img.className = 'mr-about-logo-badge';
          if (ic.parentNode) {
            ic.parentNode.replaceChild(img, ic);
            dialog.setAttribute('data-mr-logo-swapped', '1');
            break;
          }
        }
      }
    }

    // Insert the Golden Embossed Founder Plaque right above the "Licensed under GNU AGPL" block
    if (!document.getElementById('mr-gold-plaque')) {
      var anchor = null;
      var blocks = modal.querySelectorAll('div, p');
      for (var j = 0; j < blocks.length; j++) {
        var bt = (blocks[j].textContent || '').trim();
        if (bt.indexOf('Licensed under') === 0) {
          anchor = blocks[j];
          break;
        }
      }
      if (anchor && anchor.parentNode) {
        anchor.parentNode.insertBefore(buildGoldPlaque(), anchor);
      } else {
        modal.insertBefore(buildGoldPlaque(), modal.firstChild);
      }
    }
  }

  function init() {
    var oldBg = document.getElementById('mr-ambient-canvas');
    if (oldBg && oldBg.parentNode) oldBg.parentNode.removeChild(oldBg);
    mountSidebarBrand();
    mountStudioRow();
    mountAiDock();
    var homeWelcome = document.querySelector('.action-panel.welcome, .welcome-panel, #wrap, #placeholder');
    if (homeWelcome) replaceBrandTextInNode(homeWelcome);
    mountAboutPlaque();
  }

  var obs = new MutationObserver(init);
  obs.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(init, 200);
  setTimeout(init, 800);
})();
