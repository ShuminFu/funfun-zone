// What this site adds to the canvas. canvas.js and annotate.js beside this file are unchanged copies.
(() => {
  'use strict';
  if (new URLSearchParams(location.search).has('solo')) return; // one piece alone, for screenshots

  const SITE = 'https://funfun.zone/';
  const SKILL = 'https://github.com/ShuminFu/funfun-zone/tree/main/.claude/skills/workspace-taste';
  const ABOUT = 'A study of Claude’s project page with invented content, not made by Anthropic.';

  // At phone width fourteen pieces on one canvas are too small to read, so they stack in a column instead.
  const narrow = matchMedia('(max-width: 899px)');
  narrow.addEventListener('change', () => location.reload());
  if (narrow.matches) stack();
  else document.addEventListener('DOMContentLoaded', bar);

  function add(parent, tag, html) {
    const el = document.createElement(tag);
    el.innerHTML = html;
    parent.append(el);
    return el;
  }

  function bar() {
    add(document.head, 'style', `
      .site { position: fixed; left: 12px; bottom: 12px; display: flex; align-items: center; height: 24px; padding: 2px 8px 2px 2px; border-radius: 6px; background: rgb(255 255 255 / .92); box-shadow: 0 0 0 1px rgb(0 0 0 / .08), 0 1px 2px rgb(0 0 0 / .05); font: 400 11.5px/24px var(--taste-sans); }
      .site a { padding: 0 6px; border-radius: 4px; color: #1f1f1e; font-weight: 500; text-decoration: none; }
      .site a:is(:hover, :focus-visible) { background: rgb(0 0 0 / .07); outline: none; }
      .site span { margin-left: 6px; }`);
    const nav = add(document.body, 'nav', `<a href="${SITE}">FunFun Zone</a><a href="${SKILL}">Skill on GitHub</a><span>${ABOUT}</span>`);
    nav.className = 'site';
    nav.setAttribute('aria-label', 'Site');

    // Comments stay in the browser that wrote them. On the public page a visitor's would reach nobody.
    if (location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname)) return;
    add(document.head, 'style', 'body .tc-controls :is(.tc-sep, .tc-comment, .tc-caret) { display: none; }');
    addEventListener('keydown', (e) => e.key?.toLowerCase() === 'm' && e.stopImmediatePropagation(), true);
  }

  function stack() {
    const setups = new Map();
    window.taste = { setup: (id, fn) => setups.set(id, fn) };
    // canvas.js starts on this event, at the document. Stopped on its way there, the canvas never starts.
    addEventListener('DOMContentLoaded', (e) => {
      e.stopPropagation();
      add(document.head, 'style', `
        body { margin: 0; background: var(--canvas); color: #595959; font: 400 15px/21px var(--taste-sans); }
        main { padding: 24px 0 48px; }
        header { max-width: 560px; padding: 0 16px; }
        h1 { margin: 0; color: var(--taste-ink); font: 500 20px/24px var(--taste-serif); }
        p { margin: 11px 0 0; }
        header a { margin-right: 16px; color: #1757ac; text-underline-offset: 3px; }
        h2 { margin: 36px 16px 8px; font: 400 13px/17px var(--taste-sans); }
        .scroll { display: flex; overflow-x: auto; padding: 1px 16px; }
        .piece { flex: none; overflow: hidden; background: #fff; box-shadow: 0 0 0 1px rgb(0 0 0 / .08); }`);
      const main = add(document.body, 'main', `
        <header>
          <h1>${document.title}</h1>
          <p>${ABOUT}</p>
          <p>Each piece was measured and then redrawn at its real size. Swipe one sideways to see the rest of it. On a wider screen they lie on a canvas you can pan and zoom.</p>
          <p><a href="${SITE}">FunFun Zone</a><a href="${SKILL}">Skill on GitHub</a></p>
        </header>`);
      for (const tpl of document.querySelectorAll('template[data-name]')) {
        const section = add(main, 'section', '<h2></h2><div class="scroll" tabindex="0" role="group"><div class="piece"></div></div>');
        const [name, scroll] = section.children;
        name.textContent = tpl.dataset.name;
        scroll.setAttribute('aria-label', tpl.dataset.name);
        const piece = scroll.firstElementChild;
        piece.style.width = `${tpl.dataset.w}px`;
        if (tpl.dataset.h) piece.style.height = `${tpl.dataset.h}px`;
        const root = piece.attachShadow({ mode: 'open' });
        root.append(tpl.content.cloneNode(true));
        setups.get(tpl.id)?.(root);
      }
    }, { capture: true, once: true });
  }
})();
