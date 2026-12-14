/* ============================================================================
 * AF5108 Final Review — Zero-Scroll SPA Workbench Controller (app.js)
 * ============================================================================ */
(function () {
  'use strict';

  const TOPIC_IDS = ['t1', 't2', 't3', 't4', 't5', 't6', 't7'];
  const LEGACY_HASH_MAP = {
    w03: 't1',
    w05: 't2',
    w06: 't3',
    w08: 't4',
    w09: 't5',
    w10: 't6',
    w11: 't7',
    w13: 'overview'
  };

  const DONE_KEY = 'af5108-lite-done';
  const PREF_KEY = 'af5108-lite-pref';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      // Ignore storage quota errors in private browsing
    }
  }

  const COMMON = window.AF5108_COMMON || {};
  const RAW_TOPICS = (window.AF5108_TOPICS = window.AF5108_TOPICS || {});

  function getTopicsList() {
    const fallbacks = COMMON.topicFallbacks || [];
    return TOPIC_IDS.map((id, idx) => {
      const data = RAW_TOPICS[id];
      const fb = fallbacks[idx] || { id, num: idx + 1, name: `题型 ${idx + 1}`, nameEn: '', sourceLabel: '', examWeight: '', oneLiner: '', slideCount: 0 };
      if (!data) {
        return {
          ...fb,
          examTimeTip: '',
          phases: [],
          slides: [],
          deepDive: null,
          mastery: null,
          lab: null,
          _missing: true
        };
      }
      const slides = Array.isArray(data.slides) ? data.slides : [];
      const phases = Array.isArray(data.phases) && data.phases.length
        ? data.phases
        : (slides.length ? [{ id: 'p1', label: '课件精讲', startSlideIdx: 0, endSlideIdx: slides.length - 1 }] : []);
      return {
        ...fb,
        ...data,
        id,
        num: data.num || idx + 1,
        slides,
        phases,
        _missing: false
      };
    });
  }

  function getTopicById(id) {
    return getTopicsList().find((t) => t.id === id) || null;
  }

  function slideUrl(page) {
    return `assets/key-slides/s-${String(page).padStart(2, '0')}.jpg`;
  }

  // ===== Persistent Preferences & Progress =====
  const doneMap = loadJson(DONE_KEY, {});
  const pref = loadJson(PREF_KEY, { dark: false, focus: false, mask: false });

  const state = {
    route: 'overview',
    slideByTopic: {},
    tabByTopic: {},
    gridMode: false,
    pvTab: 'pv1',
    pvRate: 11,
    pvPeriod: 5,
    pvAmount: 1000
  };

  const preloadedUrls = new Set();
  function preloadSlideImg(url) {
    if (!url || preloadedUrls.has(url)) return;
    preloadedUrls.add(url);
    const img = new Image();
    img.src = url;
  }

  function preloadAdjacent(topic, idx) {
    if (!topic || !topic.slides.length) return;
    [idx - 1, idx + 1, idx + 2].forEach((i) => {
      if (i >= 0 && i < topic.slides.length) {
        preloadSlideImg(slideUrl(topic.slides[i].page));
      }
    });
  }

  // ===== Theme, Layout & Masking Toggles =====
  function applyPrefs() {
    document.documentElement.dataset.theme = pref.dark ? 'dark' : '';
    document.body.classList.toggle('mask-numbers', !!pref.mask);

    const btnMask = $('#btn-mask');
    if (btnMask) {
      btnMask.classList.toggle('is-on', !!pref.mask);
      btnMask.setAttribute('aria-pressed', String(!!pref.mask));
    }

    const btnTheme = $('#btn-theme');
    if (btnTheme) {
      btnTheme.textContent = pref.dark ? '☀' : '◐';
      btnTheme.title = pref.dark ? '切换浅色模式' : '切换深色模式';
    }

    const btnLayout = $('#btn-layout');
    if (btnLayout) {
      const onTopic = state.route !== 'overview';
      btnLayout.hidden = !onTopic;
      btnLayout.textContent = pref.focus ? '专注课件' : '双栏精讲';
      btnLayout.classList.toggle('is-on', !!pref.focus);
      btnLayout.setAttribute('aria-pressed', String(!!pref.focus));
    }

    const wbGrid = $('.wb-grid');
    if (wbGrid) {
      wbGrid.classList.toggle('is-focus', !!pref.focus);
    }

    const maskStatusEl = $('#mask-status-btn');
    if (maskStatusEl) {
      maskStatusEl.textContent = pref.mask ? '关闭遮数 (M)' : '开启遮数自测 (M)';
      maskStatusEl.classList.toggle('primary', !pref.mask);
      maskStatusEl.classList.toggle('is-on', !!pref.mask);
    }
  }

  function toggleMaskNumbers() {
    pref.mask = !pref.mask;
    saveJson(PREF_KEY, pref);
    applyPrefs();
  }

  function toggleTheme() {
    pref.dark = !pref.dark;
    saveJson(PREF_KEY, pref);
    applyPrefs();
  }

  function toggleLayoutMode() {
    pref.focus = !pref.focus;
    saveJson(PREF_KEY, pref);
    applyPrefs();
    const topic = getTopicById(state.route);
    if (topic) updateFocusSummary(topic);
  }

  // ===== Navigation Sidebar & Mobile Chips =====
  function renderNavigation() {
    const topics = getTopicsList();
    let doneCount = 0;
    topics.forEach((t) => { if (doneMap[t.id]) doneCount++; });

    const side = $('#side');
    if (side) {
      side.innerHTML = `
        <div class="side-group-label">冲刺导航</div>
        <a href="#overview" data-route="overview" class="${state.route === 'overview' ? 'active' : ''}">
          <span class="num">总</span>
          <span class="side-name">考前总览与战略</span>
        </a>
        <div class="side-group-label">7 大核心题型</div>
        ${topics.map((t) => {
          const isAct = state.route === t.id;
          const isDone = !!doneMap[t.id];
          const count = t.slides.length || t.slideCount || 0;
          return `
            <a href="#${t.id}" data-route="${t.id}" class="${isAct ? 'active' : ''} ${isDone ? 'done' : ''}">
              <span class="num">${isDone && !isAct ? '✓' : t.num}</span>
              <span class="side-name">${esc(t.name)}</span>
              <span class="cnt">${count}p</span>
            </a>`;
        }).join('')}
        <div class="side-card">
          <div class="side-prog-head">
            <span>掌握进度</span>
            <strong id="prog-text">${doneCount} / ${topics.length}</strong>
          </div>
          <div class="bar"><i id="prog-bar" style="width:${(doneCount / topics.length * 100).toFixed(1)}%"></i></div>
        </div>
        <div class="side-shortcuts">
          <div class="side-shortcuts-title">快捷键</div>
          <div class="side-shortcuts-row"><span>翻页 / 切题型</span><span><kbd>←</kbd><kbd>→</kbd> / <kbd>[</kbd><kbd>]</kbd></span></div>
          <div class="side-shortcuts-row"><span>右栏四标签</span><span><kbd>1</kbd>–<kbd>4</kbd></span></div>
          <div class="side-shortcuts-row"><span>遮数 / PV 表</span><span><kbd>M</kbd> / <kbd>P</kbd></span></div>
          <div class="side-shortcuts-row"><span>全屏灯箱缩放</span><span><kbd>Z</kbd> / <kbd>F</kbd></span></div>
        </div>
        <div class="side-archive-link">
          完整教材版存档：<a href="full.html">full.html</a>
        </div>
      `;
    }

    const chips = $('#chips');
    if (chips) {
      chips.innerHTML = `
        <a href="#overview" data-route="overview" class="${state.route === 'overview' ? 'active' : ''}">考前总览</a>
        ${topics.map((t) => {
          const isAct = state.route === t.id;
          const isDone = !!doneMap[t.id];
          return `<a href="#${t.id}" data-route="${t.id}" class="${isAct ? 'active' : ''} ${isDone ? 'done' : ''}">${t.num}. ${esc(t.name)}</a>`;
        }).join('')}
      `;
      const activeChip = chips.querySelector('a.active');
      if (activeChip) {
        chips.scrollLeft = Math.max(0, activeChip.offsetLeft - chips.clientWidth / 2 + activeChip.clientWidth / 2);
      }
    }

    const topSub = $('#top-sub');
    if (topSub) {
      if (state.route === 'overview') {
        topSub.textContent = '考前总览 · 5 题闭卷战略与 7 大题型';
      } else {
        const curTopic = topics.find((t) => t.id === state.route);
        topSub.textContent = curTopic ? `题型 ${curTopic.num} · ${curTopic.name}` : '7 大核心题型';
      }
    }
  }

  function refreshProgressOnly() {
    renderNavigation();
  }

  // ===== Overview View (#overview) =====
  function renderOverview() {
    const topics = getTopicsList();
    const meta = COMMON.examMeta || [];
    const timeStrategy = COMMON.timeStrategy || [];
    const strategies = COMMON.strategies || [];
    const faqs = COMMON.faqs || [];
    const faqImgs = COMMON.faqImages || [];
    let doneCount = 0;
    topics.forEach((t) => { if (doneMap[t.id]) doneCount++; });

    return `
      <section class="ov-hero">
        <div class="ov-hero-head">
          <div>
            <h1>${esc(COMMON.courseCode || 'AF5108')} · ${esc(COMMON.courseTitleZh || '管理者会计')} 期末冲刺工作台</h1>
            <p class="ov-hero-sub">${esc(COMMON.subtitle || '')}（当前已掌握 <strong>${doneCount}/${topics.length}</strong> 个题型）</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <a href="#t1" data-route="t1" class="top-btn primary" style="display:inline-flex;align-items:center;border-radius:8px;padding:7px 14px;text-decoration:none;color:#fff;background:var(--brand);font-weight:650">从题型 1 开始冲刺 →</a>
            <button type="button" class="top-btn" data-open-pv="1">打开 PV 现值表 (P)</button>
          </div>
        </div>
        <div class="ov-meta-grid">
          ${meta.map((m) => `
            <div class="ov-meta-card tone-${esc(m.tone || 'brand')}">
              <div class="ov-meta-label">${esc(m.label)}</div>
              <div class="ov-meta-val">${esc(m.value)}</div>
              <div class="ov-meta-sub">${esc(m.sub)}</div>
            </div>
          `).join('')}
        </div>
        ${COMMON.exclusionsNote ? `
          <div class="callout warn" style="margin-top:14px;margin-bottom:0">
            <strong>考纲减负提醒：</strong>${esc(COMMON.exclusionsNote)}
          </div>
        ` : ''}
      </section>

      <div class="ov-section-title">
        <h2>7 大必考题型考纲地图</h2>
        <span>点击卡片原地切换至对应独立工作台（Zero-Scroll SPA）</span>
      </div>

      <div class="topic-grid">
        ${topics.map((t) => {
          const isDone = !!doneMap[t.id];
          const count = t.slides.length || t.slideCount || 0;
          return `
            <a href="#${t.id}" data-route="${t.id}" class="topic-card ${isDone ? 'is-done' : ''}">
              <div class="topic-card-top">
                <span class="topic-num-pill">题型 ${t.num}${isDone ? ' · 已掌握 ✓' : ''}</span>
                ${t.examWeight ? `<span class="topic-weight-pill">${esc(t.examWeight)}</span>` : ''}
              </div>
              <h3>${esc(t.name)}</h3>
              ${t.nameEn ? `<div class="topic-card-en">${esc(t.nameEn)}</div>` : ''}
              <p class="topic-card-desc">${esc(t.oneLiner || '')}</p>
              <div class="topic-card-foot">
                <span>${esc(t.sourceLabel || '')} · ${count} 页课件</span>
                <span class="enter-cue">进入工作台 →</span>
              </div>
            </a>
          `;
        }).join('')}
      </div>

      <div class="ov-section-title">
        <h2>3 小时（180 分钟）考场时间分配与答题战略</h2>
        <span>5 道 Short-Answer 实战节奏</span>
      </div>

      <div class="ov-two-col">
        <div class="ov-box">
          <h3>三段式 180 分钟时间分配</h3>
          <div class="strategy-list">
            ${timeStrategy.map((item) => `
              <div class="strategy-item">
                <strong>${esc(item.slot)}｜${esc(item.title)}</strong>
                <p>${esc(item.detail)}</p>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="ov-box">
          <h3>阅卷采分与防丢分铁律</h3>
          <div class="strategy-list">
            ${strategies.map((s) => `
              <div class="strategy-item">
                <strong>${esc(s.title)}</strong>
                <p>${esc(s.detail)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="ov-section-title">
        <h2>官方期末 Exam FAQs 与原件核对</h2>
        <span>源自官方 FAQs for Final Exam (pp. 1–2)</span>
      </div>

      <div class="ov-box">
        <div class="faq-list">
          ${faqs.map((f, idx) => `
            <details class="faq-item" ${idx < 2 ? 'open' : ''}>
              <summary>${esc(f.q)}</summary>
              <p>${esc(f.a)}</p>
            </details>
          `).join('')}
        </div>
        ${faqImgs.length ? `
          <details style="margin-top:12px">
            <summary style="cursor:pointer;font-size:13px;font-weight:650;color:var(--brand)">展开查看官方 FAQ 原页截图（p001.jpg / p002.jpg）</summary>
            <div class="faq-img-grid">
              ${faqImgs.map((img, i) => `
                <figure style="margin:0">
                  <img src="${esc(img.src)}" alt="${esc(img.title)}" loading="lazy" data-standalone-img="${esc(img.src)}" data-standalone-title="${esc(img.title)}">
                  <figcaption style="font-size:12px;color:var(--muted);margin-top:4px">${i + 1}. ${esc(img.title)}</figcaption>
                </figure>
              `).join('')}
            </div>
          </details>
        ` : ''}
      </div>
    `;
  }

  // ===== Topic Workbench View (#t1 .. #t7) =====
  function getSlideIdx(topic) {
    if (!topic || !topic.slides.length) return 0;
    const raw = state.slideByTopic[topic.id] || 0;
    return Math.max(0, Math.min(raw, topic.slides.length - 1));
  }

  function getActiveTab(topic) {
    return state.tabByTopic[topic.id] || 1;
  }

  function findPhaseForSlide(topic, slideIdx) {
    return (topic.phases || []).find((p) => slideIdx >= p.startSlideIdx && slideIdx <= p.endSlideIdx) || null;
  }

  function renderSlideStageInner(topic) {
    const slides = topic.slides;
    if (!slides.length) {
      return '<div class="callout warn">该题型暂未加载课件图片数据。</div>';
    }
    const idx = getSlideIdx(topic);
    const curSlide = slides[idx];
    const activePhase = findPhaseForSlide(topic, idx);

    const phasesHtml = `
      <div class="phase-pills" role="navigation" aria-label="阶段快跳">
        ${topic.phases.map((p) => {
          const isAct = activePhase && activePhase.id === p.id;
          return `<button type="button" class="phase-pill ${isAct ? 'active' : ''}" data-jump-slide="${p.startSlideIdx}" title="跳至 P${slides[p.startSlideIdx]?.page || ''} (${esc(p.label)})">${esc(p.label)}</button>`;
        }).join('')}
      </div>
    `;

    const metaHtml = `
      <div class="slide-meta-bar">
        <div class="slide-meta-title">
          <span class="pg-tag">P${curSlide.page}</span>
          <span class="title-text" title="${esc(curSlide.title)}">${esc(curSlide.title)}</span>
        </div>
        <div class="slide-meta-right">
          <span>${idx + 1} / ${slides.length}</span>
          <button type="button" class="slide-zoom-btn" data-open-lb="${idx}" title="全屏高清查看 (Z / F)">放大 Z</button>
        </div>
      </div>
    `;

    let bodyHtml = '';
    if (state.gridMode) {
      bodyHtml = `
        <div class="slide-grid-view">
          ${slides.map((sl, i) => `
            <button type="button" class="grid-thumb ${i === idx ? 'active' : ''}" data-pick-slide="${i}">
              <img src="${slideUrl(sl.page)}" alt="P${sl.page} ${esc(sl.title)}" loading="lazy">
              <div class="grid-thumb-cap"><b>P${sl.page}</b><span>${esc(sl.title)}</span></div>
            </button>
          `).join('')}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="slide-canvas">
          <img class="slide-img" src="${slideUrl(curSlide.page)}" alt="P${curSlide.page} ${esc(curSlide.title)}" data-open-lb="${idx}">
        </div>
      `;
    }

    const controlsHtml = `
      <div class="slide-controls">
        <div class="slide-controls-left">
          <button type="button" class="slide-nav-btn" data-step-slide="-1" ${idx <= 0 ? 'disabled' : ''}>← 上一页</button>
          <button type="button" class="slide-nav-btn" data-step-slide="1" ${idx >= slides.length - 1 ? 'disabled' : ''}>下一页 →</button>
        </div>
        <div class="slide-controls-right">
          <button type="button" class="slide-nav-btn slide-grid-btn ${state.gridMode ? 'is-on' : ''}" data-toggle-grid="1">
            ${state.gridMode ? '返回单页' : `网格缩略 (${slides.length})`}
          </button>
        </div>
      </div>
      <div class="slide-filmstrip" id="slide-filmstrip" aria-label="页码胶片条">
        ${slides.map((sl, i) => `
          <button type="button" class="film-btn ${i === idx ? 'active' : ''}" data-jump-slide="${i}" title="P${sl.page} · ${esc(sl.title)}">${sl.page}</button>
        `).join('')}
      </div>
    `;

    return phasesHtml + metaHtml + bodyHtml + controlsHtml;
  }

  function renderSlideExplainMarkup(slide) {
    const parts = [];
    if (slide.explainHtml) {
      parts.push(`<div class="explain-block">${slide.explainHtml}</div>`);
    }
    if (slide.numbersHtml) {
      parts.push(`
        <div class="numbers-box">
          <div class="subblock-label">数据拆解与计算对数</div>
          ${slide.numbersHtml}
        </div>
      `);
    }
    if (slide.formulaEn) {
      const f = String(slide.formulaEn).trim();
      if (f.includes('formula-box')) {
        parts.push(f);
      } else {
        parts.push(`<div class="formula-box">${f}</div>`);
      }
    }
    if (slide.trap) {
      const tr = String(slide.trap).trim();
      if (tr.includes('callout')) {
        parts.push(tr);
      } else if (/^(⚠️|易错[:：])/.test(tr)) {
        parts.push(`<div class="callout warn"><strong>⚠️ </strong>${tr}</div>`);
      } else {
        parts.push(`<div class="callout warn"><strong>⚠️ 考场易错点：</strong>${tr}</div>`);
      }
    }
    return parts.join('');
  }

  function renderTab1(topic) {
    if (!topic.slides.length) {
      return '<div class="callout">暂无逐页带读内容。</div>';
    }
    const idx = getSlideIdx(topic);
    const slide = topic.slides[idx];
    const phase = findPhaseForSlide(topic, idx);

    let phaseGuideHtml = '';
    if (phase) {
      const phaseSlides = [];
      for (let i = phase.startSlideIdx; i <= phase.endSlideIdx && i < topic.slides.length; i++) {
        phaseSlides.push({ slide: topic.slides[i], idx: i });
      }
      phaseGuideHtml = `
        <div class="phase-guide-box">
          <div class="phase-guide-head">
            <span>本阶段页码导览 · ${esc(phase.label)}</span>
            <span>点击可反控左侧翻页</span>
          </div>
          <div class="phase-guide-list">
            ${phaseSlides.map((item) => `
              <button type="button" class="phase-jump-btn ${item.idx === idx ? 'active' : ''}" data-jump-slide="${item.idx}">
                <span class="pg">P${item.slide.page}</span>
                <span>${esc(item.slide.title)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    return `
      <div class="sync-head">
        <div class="sync-title-wrap">
          <span class="sync-pg">P${slide.page}</span>
          <h2>${esc(slide.title)}</h2>
        </div>
        ${phase ? `<span class="sync-phase-tag">${esc(phase.label)}</span>` : ''}
      </div>
      ${slide.action ? `
        <div class="action-strip">
          <span class="action-strip-label">本页动作</span>${slide.action}
        </div>
      ` : ''}
      ${renderSlideExplainMarkup(slide)}
      ${phaseGuideHtml}
    `;
  }

  function renderTab2(topic) {
    const dd = topic.deepDive;
    if (!dd) {
      return '<div class="callout">该题型精讲内容正在加载或暂不可用。</div>';
    }
    const qaList = Array.isArray(dd.theoryQA) ? dd.theoryQA : [];
    return `
      ${dd.essenceHtml ? `
        <div class="deep-section">
          <h3>核心原理与考纲脉络</h3>
          ${dd.essenceHtml}
        </div>
      ` : ''}
      ${dd.templateHtml ? `
        <div class="deep-section">
          <h3>考场标准答题模板与推导工具</h3>
          ${dd.templateHtml}
        </div>
      ` : ''}
      ${qaList.length ? `
        <div class="deep-section">
          <div class="qa-toolbar">
            <h3 style="margin:0;border:none;padding:0">英文理论简答满分示范（${qaList.length} 题）</h3>
            <div style="display:flex;gap:6px">
              <button type="button" class="slide-zoom-btn" data-qa-toggle="open">全部展开</button>
              <button type="button" class="slide-zoom-btn" data-qa-toggle="close">全部折叠自测</button>
            </div>
          </div>
          ${qaList.map((qa, i) => `
            <div class="qa-card">
              <div class="qa-q-en">Q${i + 1}. ${esc(qa.q)}</div>
              ${qa.qZh ? `<div class="qa-q-zh">中文题干：${esc(qa.qZh)}</div>` : ''}
              <details class="qa-details" open>
                <summary>查看英文满分示范与中文采分点</summary>
                <div class="qa-answer-wrap">
                  ${qa.answerEn ? `<div class="callout en">${qa.answerEn}</div>` : ''}
                  ${qa.keyPointsZh ? `<div class="qa-keypoints"><strong>中文采分点：</strong>${qa.keyPointsZh}</div>` : ''}
                </div>
              </details>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
  }

  function renderTab3(topic) {
    const m = topic.mastery;
    if (!m) {
      return '<div class="callout">该题型自测与易错内容正在加载或暂不可用。</div>';
    }
    const pitfalls = Array.isArray(m.pitfalls) ? m.pitfalls : [];
    const variations = Array.isArray(m.variations) ? m.variations : [];
    return `
      <div class="mask-toolbar">
        <div class="mask-toolbar-info">考前自测：开启遮数后，点击下方任意模糊数字即可单独揭晓</div>
        <div class="mask-toolbar-btns">
          <button type="button" id="mask-status-btn" class="${pref.mask ? 'is-on' : 'primary'}" data-toggle-mask="1">
            ${pref.mask ? '关闭遮数 (M)' : '开启遮数自测 (M)'}
          </button>
          <button type="button" data-peek-all="1">全部揭晓</button>
          <button type="button" data-peek-all="0">重新遮住</button>
        </div>
      </div>

      ${pitfalls.length ? `
        <div class="deep-section">
          <h3>高频易错点（❌ 常见错法 vs ✅ 正确做法）</h3>
          <div class="pitfall-list">
            ${pitfalls.map((p, i) => `
              <div class="pitfall-item">
                <h4>${i + 1}. ${esc(p.title)}</h4>
                <div class="pf-wrong"><strong>❌ 常见错误：</strong>${p.wrong}</div>
                <div class="pf-right"><strong>✅ 正确做法：</strong>${p.right}</div>
                ${p.why ? `<p class="pf-why"><strong>原因剖析：</strong>${p.why}</p>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${variations.length ? `
        <div class="deep-section">
          <h3>考场常见变形应对</h3>
          <div class="variation-list">
            ${variations.map((v, i) => `
              <div class="variation-item">
                <h4>变形 ${i + 1}：${esc(v.scenario)}</h4>
                <div>${v.solutionHtml || ''}</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${m.workedSolutionHtml ? `
        <div class="deep-section">
          <h3>${esc(m.workedSolutionTitle || '完整标准解答（支持遮数自测）')}</h3>
          <div class="worked-sol-wrap">${m.workedSolutionHtml}</div>
        </div>
      ` : ''}
    `;
  }

  function renderTab4(topic) {
    const lab = topic.lab;
    if (!lab) {
      return '<div class="callout">该题型暂无交互演练器。</div>';
    }
    return `
      <div class="lab-header">
        <h3>${esc(lab.title || '交互演练实验室')}</h3>
        ${lab.desc ? `<p>${esc(lab.desc)}</p>` : ''}
      </div>
      <div class="lab-box" id="lab-mount"></div>
    `;
  }

  function mountTab4Lab(topic) {
    const mountEl = $('#lab-mount');
    if (!mountEl || !topic || !topic.lab || typeof topic.lab.render !== 'function') return;
    try {
      mountEl.innerHTML = '';
      topic.lab.render(mountEl);
    } catch (err) {
      mountEl.innerHTML = `<div class="callout danger"><strong>交互器渲染出错：</strong>${esc(err && err.message ? err.message : String(err))}</div>`;
    }
  }

  function renderFocusSummaryInner(topic) {
    if (!topic.slides.length) return '';
    const idx = getSlideIdx(topic);
    const slide = topic.slides[idx];
    return `
      <div class="focus-summary-head">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="sync-pg">P${slide.page}</span>
          <strong>${esc(slide.title)}</strong>
        </div>
        <button type="button" class="slide-zoom-btn" data-switch-split="1">切回双栏精讲</button>
      </div>
      ${slide.action ? `<p class="focus-action-text">本页动作：${slide.action}</p>` : ''}
      <details class="focus-details">
        <summary>展开本页精讲与数据拆解</summary>
        <div class="focus-details-body">
          ${renderSlideExplainMarkup(slide)}
        </div>
      </details>
    `;
  }

  function updateFocusSummary(topic) {
    const box = $('#focus-summary-card');
    if (!box) return;
    if (pref.focus && topic && topic.slides.length) {
      box.hidden = false;
      box.innerHTML = renderFocusSummaryInner(topic);
    } else {
      box.hidden = true;
      box.innerHTML = '';
    }
  }

  function renderTopicView(topic) {
    const topics = getTopicsList();
    const curIndex = topics.findIndex((t) => t.id === topic.id);
    const prevTopic = curIndex > 0 ? topics[curIndex - 1] : null;
    const nextTopic = curIndex < topics.length - 1 ? topics[curIndex + 1] : null;
    const activeTab = getActiveTab(topic);

    const tabsMeta = [
      { n: 1, label: '逐页带读' },
      { n: 2, label: '讲透考点' },
      { n: 3, label: '易错自测' },
      { n: 4, label: '交互演练' }
    ];

    let tabBodyHtml = '';
    if (activeTab === 1) tabBodyHtml = renderTab1(topic);
    else if (activeTab === 2) tabBodyHtml = renderTab2(topic);
    else if (activeTab === 3) tabBodyHtml = renderTab3(topic);
    else tabBodyHtml = renderTab4(topic);

    return `
      <section class="workbench" data-topic-id="${topic.id}">
        <div class="topic-header">
          <div class="topic-head-main">
            <div class="topic-head-top">
              <span class="topic-badge">题型 ${topic.num} / 7</span>
              ${topic.sourceLabel ? `<span class="topic-src">${esc(topic.sourceLabel)}</span>` : ''}
              ${topic.examWeight ? `<span class="topic-weight">${esc(topic.examWeight)}</span>` : ''}
              ${topic.examTimeTip ? `<span class="topic-time-tip">${esc(topic.examTimeTip)}</span>` : ''}
            </div>
            <h1>${esc(topic.name)}${topic.nameEn ? `<span class="topic-head-en">${esc(topic.nameEn)}</span>` : ''}</h1>
            ${topic.oneLiner ? `<p class="topic-oneliner">${esc(topic.oneLiner)}</p>` : ''}
          </div>
          <label class="mastery-toggle" title="勾选标记本题型已掌握并记录进度">
            <input type="checkbox" data-done="${topic.id}" ${doneMap[topic.id] ? 'checked' : ''}>
            <span>已掌握</span>
          </label>
        </div>

        ${topic._missing ? `
          <div class="callout warn">
            <strong>数据未加载：</strong><code>window.AF5108_TOPICS.${topic.id}</code> 尚未定义，请确认对应数据脚本文件已正确加载。
          </div>
        ` : `
          <div class="wb-grid ${pref.focus ? 'is-focus' : ''}">
            <div class="slide-stage-col">
              <div class="slide-stage" id="slide-stage">
                ${renderSlideStageInner(topic)}
              </div>
              <div class="focus-summary-card" id="focus-summary-card" ${pref.focus ? '' : 'hidden'}>
                ${pref.focus ? renderFocusSummaryInner(topic) : ''}
              </div>
            </div>

            <div class="study-panel">
              <div class="tab-bar" role="tablist" aria-label="精讲功能切换">
                ${tabsMeta.map((tb) => `
                  <button type="button"
                    class="tab-btn ${activeTab === tb.n ? 'active' : ''}"
                    role="tab"
                    data-tab="${tb.n}"
                    aria-selected="${activeTab === tb.n ? 'true' : 'false'}"
                    title="快捷键 ${tb.n}">
                    <span class="tab-k">${tb.n}</span>
                    <span>${tb.label}</span>
                  </button>
                `).join('')}
              </div>
              <div class="tab-body" id="tab-body">${tabBodyHtml}</div>
            </div>
          </div>
        `}

        <div class="topic-footer-nav">
          ${prevTopic ? `
            <a href="#${prevTopic.id}" data-route="${prevTopic.id}" class="topic-nav-link prev">
              <span class="topic-nav-dir">← 上一题型（快捷键 [ ）</span>
              <span class="topic-nav-title">题型 ${prevTopic.num}：${esc(prevTopic.name)}</span>
            </a>
          ` : `
            <a href="#overview" data-route="overview" class="topic-nav-link prev">
              <span class="topic-nav-dir">← 返回</span>
              <span class="topic-nav-title">考前总览与考试策略</span>
            </a>
          `}
          ${nextTopic ? `
            <a href="#${nextTopic.id}" data-route="${nextTopic.id}" class="topic-nav-link next">
              <span class="topic-nav-dir">下一题型（快捷键 ] ）→</span>
              <span class="topic-nav-title">题型 ${nextTopic.num}：${esc(nextTopic.name)}</span>
            </a>
          ` : `
            <a href="#overview" data-route="overview" class="topic-nav-link next">
              <span class="topic-nav-dir">全部完成 →</span>
              <span class="topic-nav-title">返回考前总览核对清单</span>
            </a>
          `}
        </div>
      </section>
    `;
  }

  function centerFilmstripActive() {
    const strip = $('#slide-filmstrip');
    if (!strip) return;
    const btn = strip.querySelector('.film-btn.active');
    if (!btn) return;
    strip.scrollLeft = Math.max(0, btn.offsetLeft - strip.clientWidth / 2 + btn.clientWidth / 2);
  }

  function setSlideIndex(newIdx) {
    const topic = getTopicById(state.route);
    if (!topic || !topic.slides.length) return;
    const clamped = Math.max(0, Math.min(newIdx, topic.slides.length - 1));
    state.slideByTopic[topic.id] = clamped;
    preloadAdjacent(topic, clamped);

    const stage = $('#slide-stage');
    if (stage) {
      stage.innerHTML = renderSlideStageInner(topic);
      centerFilmstripActive();
    }
    if (pref.focus) {
      updateFocusSummary(topic);
    }
    if (getActiveTab(topic) === 1) {
      const tabBody = $('#tab-body');
      if (tabBody) tabBody.innerHTML = renderTab1(topic);
    }
  }

  function setActiveTab(tabNum) {
    const topic = getTopicById(state.route);
    if (!topic) return;
    const n = Math.max(1, Math.min(4, Number(tabNum) || 1));
    if (pref.focus) {
      pref.focus = false;
      saveJson(PREF_KEY, pref);
      applyPrefs();
      updateFocusSummary(topic);
    }
    state.tabByTopic[topic.id] = n;

    $$('.tab-btn').forEach((btn) => {
      const active = Number(btn.dataset.tab) === n;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const tabBody = $('#tab-body');
    if (!tabBody) return;
    if (n === 1) tabBody.innerHTML = renderTab1(topic);
    else if (n === 2) tabBody.innerHTML = renderTab2(topic);
    else if (n === 3) {
      tabBody.innerHTML = renderTab3(topic);
      applyPrefs();
    } else {
      tabBody.innerHTML = renderTab4(topic);
      mountTab4Lab(topic);
    }
  }

  // ===== SPA Router (Zero-Scroll Instant Switch) =====
  function parseRoute(rawHash) {
    const cleaned = String(rawHash || '').replace(/^#/, '').split('?')[0].trim().toLowerCase();
    if (!cleaned) return 'overview';
    if (LEGACY_HASH_MAP[cleaned]) return LEGACY_HASH_MAP[cleaned];
    if (cleaned === 'overview' || TOPIC_IDS.includes(cleaned)) return cleaned;
    return 'overview';
  }

  function navigate(route, push) {
    const target = parseRoute(route);
    state.route = target;
    state.gridMode = false;

    if (push) {
      const targetHash = '#' + target;
      if (location.hash !== targetHash) {
        history.pushState(null, '', targetHash);
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' });

    const view = $('#main-view');
    if (view) {
      view.classList.remove('view-enter');
      void view.offsetWidth;
      if (target === 'overview') {
        view.innerHTML = renderOverview();
        document.title = 'AF5108 · 期末关键例题冲刺工作台';
      } else {
        const topic = getTopicById(target);
        view.innerHTML = topic ? renderTopicView(topic) : renderOverview();
        if (topic) {
          document.title = `题型 ${topic.num} ${topic.name} · AF5108`;
          preloadAdjacent(topic, getSlideIdx(topic));
          if (getActiveTab(topic) === 4 && !topic._missing) {
            mountTab4Lab(topic);
          }
          centerFilmstripActive();
        }
      }
      view.classList.add('view-enter');
    }

    renderNavigation();
    applyPrefs();
  }

  function stepTopic(delta) {
    const order = ['overview', ...TOPIC_IDS];
    const idx = order.indexOf(state.route);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < order.length) {
      navigate(order[nextIdx], true);
    }
  }

  // ===== Fullscreen Lightbox (#lb) — Zoom, Drag Pan & Swipe =====
  const lb = {
    open: false,
    mode: 'topic', // 'topic' or 'standalone'
    topicId: null,
    slideIdx: 0,
    standaloneUrl: '',
    standaloneTitle: '',
    scale: 1,
    panX: 0,
    panY: 0,
    dragging: false,
    didDrag: false,
    dragStartX: 0,
    dragStartY: 0,
    panStartX: 0,
    panStartY: 0,
    touchStartX: null
  };

  function applyLbTransform() {
    const img = $('#lb-img');
    const stage = $('#lb-stage');
    const readout = $('#lb-zoom-readout');
    if (!img || !stage) return;
    if (lb.scale <= 1.01) {
      lb.scale = 1;
      lb.panX = 0;
      lb.panY = 0;
    }
    img.style.transform = `translate3d(${lb.panX}px, ${lb.panY}px, 0) scale(${lb.scale})`;
    stage.classList.toggle('is-zoomed', lb.scale > 1.01);
    stage.classList.toggle('is-dragging', lb.dragging);
    if (readout) {
      readout.textContent = `${Math.round(lb.scale * 100)}%`;
    }
  }

  function setLbScale(newScale) {
    lb.scale = Math.max(1, Math.min(3.4, Number(newScale) || 1));
    if (lb.scale <= 1.01) {
      lb.scale = 1;
      lb.panX = 0;
      lb.panY = 0;
    }
    applyLbTransform();
  }

  function renderLightboxSlide() {
    const img = $('#lb-img');
    const title = $('#lb-title');
    const count = $('#lb-count');
    const prevBtn = $('#lb-prev');
    const nextBtn = $('#lb-next');

    lb.scale = 1;
    lb.panX = 0;
    lb.panY = 0;
    applyLbTransform();

    if (lb.mode === 'standalone') {
      img.src = lb.standaloneUrl;
      title.textContent = lb.standaloneTitle || '参考原页';
      count.textContent = '1 / 1';
      prevBtn.hidden = true;
      nextBtn.hidden = true;
      return;
    }

    const topic = getTopicById(lb.topicId);
    if (!topic || !topic.slides.length) return;
    const total = topic.slides.length;
    lb.slideIdx = (lb.slideIdx + total) % total;
    const sl = topic.slides[lb.slideIdx];

    img.src = slideUrl(sl.page);
    title.textContent = `题型 ${topic.num} ${topic.name} · P${sl.page} ${sl.title}`;
    count.textContent = `${lb.slideIdx + 1} / ${total}`;
    prevBtn.hidden = total <= 1;
    nextBtn.hidden = total <= 1;

    // Keep underlying slide stage in sync
    if (state.route === topic.id) {
      setSlideIndex(lb.slideIdx);
    }
    preloadAdjacent(topic, lb.slideIdx);
  }

  function openTopicLightbox(topicId, slideIdx) {
    const topic = getTopicById(topicId);
    if (!topic || !topic.slides.length) return;
    lb.open = true;
    lb.mode = 'topic';
    lb.topicId = topicId;
    lb.slideIdx = slideIdx;
    $('#lb').hidden = false;
    document.body.style.overflow = 'hidden';
    renderLightboxSlide();
  }

  function openStandaloneLightbox(url, title) {
    lb.open = true;
    lb.mode = 'standalone';
    lb.standaloneUrl = url;
    lb.standaloneTitle = title;
    $('#lb').hidden = false;
    document.body.style.overflow = 'hidden';
    renderLightboxSlide();
  }

  function closeLightbox() {
    if (!lb.open) return;
    lb.open = false;
    lb.dragging = false;
    $('#lb').hidden = true;
    document.body.style.overflow = '';
  }

  function initLightboxEvents() {
    const stage = $('#lb-stage');
    const img = $('#lb-img');

    $('#lb-close').addEventListener('click', closeLightbox);
    $('#lb-prev').addEventListener('click', () => {
      if (lb.mode === 'topic') { lb.slideIdx -= 1; renderLightboxSlide(); }
    });
    $('#lb-next').addEventListener('click', () => {
      if (lb.mode === 'topic') { lb.slideIdx += 1; renderLightboxSlide(); }
    });
    $('#lb-zoom-in').addEventListener('click', () => setLbScale(lb.scale + 0.4));
    $('#lb-zoom-out').addEventListener('click', () => setLbScale(lb.scale - 0.4));
    $('#lb-zoom-reset').addEventListener('click', () => setLbScale(lb.scale > 1.05 ? 1 : 1.8));

    img.addEventListener('dblclick', (e) => {
      e.preventDefault();
      setLbScale(lb.scale > 1.05 ? 1 : 1.8);
    });

    stage.addEventListener('wheel', (e) => {
      if (!lb.open) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.25 : -0.25;
      setLbScale(lb.scale + delta);
    }, { passive: false });

    stage.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      lb.didDrag = false;
      if (lb.scale > 1.01) {
        lb.dragging = true;
        lb.dragStartX = e.clientX;
        lb.dragStartY = e.clientY;
        lb.panStartX = lb.panX;
        lb.panStartY = lb.panY;
        stage.setPointerCapture(e.pointerId);
        applyLbTransform();
      } else if (e.pointerType === 'touch') {
        lb.touchStartX = e.clientX;
      }
    });

    stage.addEventListener('pointermove', (e) => {
      if (!lb.dragging) return;
      const dx = e.clientX - lb.dragStartX;
      const dy = e.clientY - lb.dragStartY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) lb.didDrag = true;
      lb.panX = lb.panStartX + dx;
      lb.panY = lb.panStartY + dy;
      applyLbTransform();
    });

    const endDrag = (e) => {
      if (lb.dragging) {
        lb.dragging = false;
        applyLbTransform();
      }
      if (lb.touchStartX !== null && lb.scale <= 1.05 && e.pointerType === 'touch') {
        const dx = e.clientX - lb.touchStartX;
        lb.touchStartX = null;
        if (Math.abs(dx) > 50 && lb.mode === 'topic') {
          lb.slideIdx += dx < 0 ? 1 : -1;
          renderLightboxSlide();
        }
      } else {
        lb.touchStartX = null;
      }
    };

    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    stage.addEventListener('click', (e) => {
      if (lb.didDrag) { lb.didDrag = false; return; }
      if (e.target === stage) closeLightbox();
    });
  }

  // ===== Official PV & PVA Tables Modal (#pv-modal) =====
  // Uses standard 4-decimal rounding verified 100% against assets/PV-tables/p001.jpg & p002.jpg
  function pvFactor(ratePct, n, isAnnuity) {
    const r = ratePct / 100;
    const raw = isAnnuity ? (1 - 1 / Math.pow(1 + r, n)) / r : 1 / Math.pow(1 + r, n);
    return (Math.round((raw + 1e-12) * 10000) / 10000).toFixed(4);
  }

  function renderPvModalBody() {
    const body = $('#pv-body');
    if (!body) return;
    const cfg = COMMON.pvConfig || {};
    const rates = cfg.rates || [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
    const periodsPV1 = cfg.periodsPV1 || [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,30,40,50,60];
    const periodsPVA = cfg.periodsPVA || [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,30,40,50];
    const periodsAll = cfg.periodsAll || periodsPV1;

    $$('.pv-tab-btn').forEach((btn) => {
      const act = btn.dataset.pvTab === state.pvTab;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-selected', String(act));
    });

    if (state.pvTab === 'img1') {
      body.innerHTML = `<img class="pv-raw-img" src="assets/PV-tables/p001.jpg" alt="Present Value of $1 官方原图">`;
      return;
    }
    if (state.pvTab === 'img2') {
      body.innerHTML = `<img class="pv-raw-img" src="assets/PV-tables/p002.jpg" alt="Present Value of an Ordinary Annuity of $1 官方原图">`;
      return;
    }

    const isAnnuity = state.pvTab === 'pva';
    const rowPeriods = isAnnuity ? periodsPVA : periodsPV1;
    const f1 = pvFactor(state.pvRate, state.pvPeriod, false);
    const fa = pvFactor(state.pvRate, state.pvPeriod, true);
    const amt = Number(state.pvAmount) || 0;

    body.innerHTML = `
      <div class="pv-lookup-bar">
        <div class="pv-lookup-field">
          <label for="pv-sel-rate">利率 i (%)</label>
          <select id="pv-sel-rate">
            ${rates.map((r) => `<option value="${r}" ${r === state.pvRate ? 'selected' : ''}>${r}%</option>`).join('')}
          </select>
        </div>
        <div class="pv-lookup-field">
          <label for="pv-sel-period">期数 n</label>
          <select id="pv-sel-period">
            ${periodsAll.map((n) => `<option value="${n}" ${n === state.pvPeriod ? 'selected' : ''}>n = ${n}</option>`).join('')}
          </select>
        </div>
        <div class="pv-lookup-field">
          <label for="pv-inp-amount">折现金额 ($)</label>
          <input id="pv-inp-amount" type="number" step="100" value="${amt}" style="width:120px">
        </div>
        <div class="pv-readout">
          <div class="pv-readout-pill">
            PV of $1：<strong>${f1}</strong> → $${(amt * Number(f1)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div class="pv-readout-pill">
            PV of Annuity：<strong>${fa}</strong> → $${(amt * Number(fa)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      <div class="pv-table-wrap">
        <table class="pv-table" aria-label="${isAnnuity ? 'Present value of an ordinary annuity of $1' : 'Present value of $1'}">
          <thead>
            <tr>
              <th title="期数 n">n \\ i</th>
              ${rates.map((r) => `<th data-pv-rate="${r}" class="${r === state.pvRate ? 'col-active' : ''}" title="点击定位 ${r}% 列">${r}%</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${rowPeriods.map((n) => {
              const rowHit = n === state.pvPeriod;
              return `
                <tr class="${rowHit ? 'row-active' : ''}">
                  <td data-pv-period="${n}" title="点击定位 n=${n} 行">${n}</td>
                  ${rates.map((r) => {
                    const colHit = r === state.pvRate;
                    const cellHit = rowHit && colHit;
                    const cls = [colHit ? 'col-active' : '', cellHit ? 'cell-hit' : ''].filter(Boolean).join(' ');
                    return `<td data-pv-rate="${r}" data-pv-period="${n}" class="${cls}">${pvFactor(r, n, isAnnuity)}</td>`;
                  }).join('')}
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
      <div class="pv-note">
        提示：点击任意<strong>表头利率列</strong>、<strong>左侧期数行</strong>或<strong>表中单元格</strong>即可十字高亮定位（4 位小数与考场官方印发表 p001.jpg / p002.jpg 完全一致${isAnnuity ? '；注：官方年金表 p002.jpg 列至 n=50，上方读数栏仍支持计算 n=60' : ''}）。
      </div>
    `;
  }

  function openPvModal() {
    const modal = $('#pv-modal');
    if (!modal) return;
    modal.hidden = false;
    renderPvModalBody();
  }

  function closePvModal() {
    const modal = $('#pv-modal');
    if (modal) modal.hidden = true;
  }

  function togglePvModal() {
    const modal = $('#pv-modal');
    if (!modal) return;
    if (modal.hidden) openPvModal();
    else closePvModal();
  }

  function initPvEvents() {
    $('#pv-close').addEventListener('click', closePvModal);
    $('#pv-modal').addEventListener('click', (e) => {
      if (e.target.id === 'pv-modal') closePvModal();
    });
    $('#pv-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pv-tab]');
      if (!btn) return;
      state.pvTab = btn.dataset.pvTab;
      renderPvModalBody();
    });
    $('#pv-body').addEventListener('click', (e) => {
      const cell = e.target.closest('[data-pv-rate], [data-pv-period]');
      if (!cell || cell.tagName === 'SELECT' || cell.tagName === 'INPUT') return;
      if (cell.dataset.pvRate) state.pvRate = Number(cell.dataset.pvRate);
      if (cell.dataset.pvPeriod) state.pvPeriod = Number(cell.dataset.pvPeriod);
      renderPvModalBody();
    });
    $('#pv-body').addEventListener('change', (e) => {
      if (e.target.id === 'pv-sel-rate') {
        state.pvRate = Number(e.target.value);
        renderPvModalBody();
      } else if (e.target.id === 'pv-sel-period') {
        state.pvPeriod = Number(e.target.value);
        renderPvModalBody();
      } else if (e.target.id === 'pv-inp-amount') {
        state.pvAmount = Number(e.target.value) || 0;
        renderPvModalBody();
      }
    });
  }

  // ===== Global Delegated Interactions & Keyboard Shortcuts =====
  function bindEvents() {
    $('#btn-layout').addEventListener('click', toggleLayoutMode);
    $('#btn-mask').addEventListener('click', toggleMaskNumbers);
    $('#btn-pv').addEventListener('click', togglePvModal);
    $('#btn-theme').addEventListener('click', toggleTheme);

    // Delegated clicks across routes, slides, tabs, masks, Q&A, lightbox triggers
    document.addEventListener('click', (e) => {
      // 1. Individual number mask peek toggle
      const maskEl = e.target.closest('.num-mask');
      if (maskEl && document.body.classList.contains('mask-numbers')) {
        maskEl.classList.toggle('peek');
        return;
      }

      // 2. Open PV modal button inside overview
      if (e.target.closest('[data-open-pv]')) {
        openPvModal();
        return;
      }

      // 3. SPA route navigation (links with data-route or #overview/#t1..#t7/#w03..#w13)
      const routeLink = e.target.closest('a[data-route], a[href^="#"]');
      if (routeLink) {
        const href = routeLink.getAttribute('href') || '';
        const rawKey = routeLink.dataset.route || href.replace(/^#/, '').split('?')[0].toLowerCase();
        if (rawKey === 'overview' || TOPIC_IDS.includes(rawKey) || LEGACY_HASH_MAP[rawKey]) {
          e.preventDefault();
          navigate(rawKey, true);
          return;
        }
      }

      // 4. Slide stage actions
      const stepBtn = e.target.closest('[data-step-slide]');
      if (stepBtn) {
        const topic = getTopicById(state.route);
        if (topic) setSlideIndex(getSlideIdx(topic) + Number(stepBtn.dataset.stepSlide));
        return;
      }

      const jumpBtn = e.target.closest('[data-jump-slide]');
      if (jumpBtn) {
        state.gridMode = false;
        setSlideIndex(Number(jumpBtn.dataset.jumpSlide));
        return;
      }

      const pickBtn = e.target.closest('[data-pick-slide]');
      if (pickBtn) {
        state.gridMode = false;
        setSlideIndex(Number(pickBtn.dataset.pickSlide));
        return;
      }

      if (e.target.closest('[data-toggle-grid]')) {
        state.gridMode = !state.gridMode;
        const topic = getTopicById(state.route);
        if (topic) {
          const stage = $('#slide-stage');
          if (stage) stage.innerHTML = renderSlideStageInner(topic);
          centerFilmstripActive();
        }
        return;
      }

      if (e.target.closest('[data-switch-split]')) {
        if (pref.focus) toggleLayoutMode();
        return;
      }

      // 5. Right 4 tabs
      const tabBtn = e.target.closest('[data-tab]');
      if (tabBtn) {
        setActiveTab(Number(tabBtn.dataset.tab));
        return;
      }

      // 6. Tab 2 Q&A expand/collapse all
      const qaToggle = e.target.closest('[data-qa-toggle]');
      if (qaToggle) {
        const openAll = qaToggle.dataset.qaToggle === 'open';
        $$('.qa-details').forEach((d) => { d.open = openAll; });
        return;
      }

      // 7. Tab 3 mask controls
      if (e.target.closest('[data-toggle-mask]')) {
        toggleMaskNumbers();
        return;
      }
      const peekAll = e.target.closest('[data-peek-all]');
      if (peekAll) {
        const reveal = peekAll.dataset.peekAll === '1';
        if (!reveal && !pref.mask) {
          pref.mask = true;
          saveJson(PREF_KEY, pref);
          applyPrefs();
        }
        $$('.num-mask').forEach((el) => el.classList.toggle('peek', reveal));
        return;
      }

      // 8. Lightbox triggers
      const lbTrigger = e.target.closest('[data-open-lb]');
      if (lbTrigger) {
        const topic = getTopicById(state.route);
        if (topic) openTopicLightbox(topic.id, Number(lbTrigger.dataset.openLb));
        return;
      }

      const standaloneTrigger = e.target.closest('[data-standalone-img]');
      if (standaloneTrigger) {
        openStandaloneLightbox(
          standaloneTrigger.dataset.standaloneImg,
          standaloneTrigger.dataset.standaloneTitle
        );
      }
    });

    // Mastery checkbox persistence
    document.addEventListener('change', (e) => {
      const doneId = e.target && e.target.dataset ? e.target.dataset.done : null;
      if (!doneId) return;
      doneMap[doneId] = !!e.target.checked;
      saveJson(DONE_KEY, doneMap);
      refreshProgressOnly();
    });

    // Browser history navigation
    window.addEventListener('hashchange', () => {
      navigate(parseRoute(location.hash), false);
    });
    window.addEventListener('popstate', () => {
      navigate(parseRoute(location.hash), false);
    });

    // Global Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      const activeTag = document.activeElement ? document.activeElement.tagName : '';
      const isEditing = /INPUT|TEXTAREA|SELECT/.test(activeTag) ||
        (document.activeElement && document.activeElement.isContentEditable);

      if (e.key === 'Escape') {
        if (lb.open) {
          e.preventDefault();
          closeLightbox();
        } else if (!$('#pv-modal').hidden) {
          e.preventDefault();
          closePvModal();
        }
        return;
      }

      if (isEditing || e.metaKey || e.ctrlKey || e.altKey) return;

      const lower = e.key.toLowerCase();

      // Lightbox open keyboard controls
      if (lb.open) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          if (lb.mode === 'topic') { lb.slideIdx += 1; renderLightboxSlide(); }
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          if (lb.mode === 'topic') { lb.slideIdx -= 1; renderLightboxSlide(); }
        } else if (lower === 'z' || lower === 'f') {
          e.preventDefault();
          setLbScale(lb.scale > 1.05 ? 1 : 1.8);
        } else if (e.key === '+' || e.key === '=') {
          e.preventDefault();
          setLbScale(lb.scale + 0.4);
        } else if (e.key === '-') {
          e.preventDefault();
          setLbScale(lb.scale - 0.4);
        }
        return;
      }

      // PV Modal toggle (P)
      if (lower === 'p') {
        e.preventDefault();
        togglePvModal();
        return;
      }

      // If PV Modal is open, don't trigger background shortcuts
      if (!$('#pv-modal').hidden) return;

      // Masking toggle (M)
      if (lower === 'm') {
        e.preventDefault();
        toggleMaskNumbers();
        return;
      }

      // Cross-topic switch ([ / ])
      if (e.key === '[') {
        e.preventDefault();
        stepTopic(-1);
        return;
      }
      if (e.key === ']') {
        e.preventDefault();
        stepTopic(1);
        return;
      }

      // Topic-only shortcuts
      const topic = getTopicById(state.route);
      if (!topic) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSlideIndex(getSlideIdx(topic) - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSlideIndex(getSlideIdx(topic) + 1);
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        setActiveTab(Number(e.key));
      } else if (lower === 'z' || lower === 'f') {
        e.preventDefault();
        openTopicLightbox(topic.id, getSlideIdx(topic));
      }
    });
  }

  function init() {
    initLightboxEvents();
    initPvEvents();
    bindEvents();
    navigate(parseRoute(location.hash), false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
