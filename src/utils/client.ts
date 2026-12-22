// client.ts — 浏览器端交互：明暗切换、中英切换、代码块复制与明暗切换、独立公式识别、插图轻量灯箱
import { ui } from '../config/i18n';

const THEME_KEY = 'theme';
const LANG_KEY = 'lang';
const CODE_THEME_KEY = 'code-theme';

const LANG_NAMES: Record<string, string> = {
  js: 'JavaScript',
  jsx: 'JSX',
  ts: 'TypeScript',
  tsx: 'TSX',
  py: 'Python',
  python: 'Python',
  cpp: 'C++',
  'c++': 'C++',
  c: 'C',
  'c#': 'C#',
  sh: 'Bash',
  bash: 'Bash',
  shell: 'Shell',
  zsh: 'Zsh',
  json: 'JSON',
  html: 'HTML',
  css: 'CSS',
  md: 'Markdown',
  markdown: 'Markdown',
  rust: 'Rust',
  go: 'Go',
  java: 'Java',
  swift: 'Swift',
  kotlin: 'Kotlin',
  yaml: 'YAML',
  sql: 'SQL',
  plaintext: 'Text',
};

function stored(key: string, fallback: string): string {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}

function currentLang(): 'zh' | 'en' {
  return stored(LANG_KEY, 'zh') === 'en' ? 'en' : 'zh';
}

function applyTheme() {
  const theme = stored(THEME_KEY, 'dark') === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
}

function applyLang() {
  const lang = currentLang();
  const dict = ui[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.documentElement.dataset.lang = lang;

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n as keyof typeof dict;
    if (key in dict) {
      el.textContent = dict[key].replace(/\{n\}/g, el.dataset.n ?? '');
    }
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml as keyof typeof dict;
    if (key in dict) el.innerHTML = dict[key];
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-title]').forEach((el) => {
    const key = el.dataset.i18nTitle as keyof typeof dict;
    if (key in dict) el.title = dict[key];
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria as keyof typeof dict;
    if (key in dict) el.setAttribute('aria-label', dict[key]);
  });

  document.querySelectorAll<HTMLElement>('[data-action="lang"]').forEach((btn) => {
    btn.textContent = lang === 'zh' ? 'EN' : '中';
  });

  window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  window.dispatchEvent(new Event('resize'));
}

document.querySelectorAll<HTMLElement>('[data-action="theme"]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const siteBefore = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    const newSite = siteBefore === 'dark' ? 'light' : 'dark';
    const code = stored(CODE_THEME_KEY, siteBefore);
    if (code === siteBefore) {
      save(CODE_THEME_KEY, newSite);
    }
    save(THEME_KEY, newSite);
    applyTheme();
    applyCodeTheme();
  });
});

document.querySelectorAll<HTMLElement>('[data-action="lang"]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = currentLang() === 'en' ? 'zh' : 'en';
    save(LANG_KEY, next);
    applyLang();
  });
});

/* ---------- 代码块工具栏：语言名 + 复制 + 明暗切换 ---------- */
function applyCodeTheme() {
  const siteTheme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  const theme = stored(CODE_THEME_KEY, siteTheme);
  document.querySelectorAll<HTMLElement>('.code-block').forEach((el) => {
    el.classList.toggle('code-dark', theme === 'dark');
  });
}

document.querySelectorAll<HTMLElement>('pre.astro-code').forEach((pre) => {
  if (pre.parentElement?.classList.contains('code-block')) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'code-block';
  pre.parentNode?.insertBefore(wrapper, pre);
  wrapper.appendChild(pre);

  const header = document.createElement('div');
  header.className = 'code-block-header';

  const label = document.createElement('span');
  label.className = 'code-block-lang';
  const raw = (pre.dataset.language ?? '').toLowerCase();
  label.textContent = LANG_NAMES[raw] ?? (raw || 'Code');

  const actions = document.createElement('div');
  actions.className = 'code-block-actions';

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'code-block-btn';
  copyBtn.dataset.i18n = 'article.copy';
  copyBtn.textContent = ui[currentLang()]['article.copy'];
  copyBtn.addEventListener('click', async () => {
    const codeText = pre.querySelector('code')?.innerText ?? pre.innerText;
    try {
      await navigator.clipboard.writeText(codeText);
      copyBtn.textContent = ui[currentLang()]['article.copied'];
      copyBtn.classList.add('is-copied');
      window.setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        copyBtn.textContent = ui[currentLang()]['article.copy'];
      }, 1500);
    } catch {
      /* ignore */
    }
  });

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'code-block-btn code-block-toggle';
  toggle.textContent = '◐';
  toggle.dataset.i18nTitle = 'code.theme';
  toggle.dataset.i18nAria = 'code.theme';
  toggle.title = '切换代码明暗';
  toggle.setAttribute('aria-label', '切换代码明暗');
  toggle.addEventListener('click', () => {
    const siteTheme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    const current = stored(CODE_THEME_KEY, siteTheme) === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    save(CODE_THEME_KEY, next);
    applyCodeTheme();
  });

  actions.appendChild(copyBtn);
  actions.appendChild(toggle);
  header.appendChild(label);
  header.appendChild(actions);
  wrapper.prepend(header);
});

/* ---------- 独立单行数学公式段落识别 ---------- */
document.querySelectorAll<HTMLElement>('.prose p').forEach((p) => {
  const meaningfulNodes = Array.from(p.childNodes).filter(
    (node) => !(node.nodeType === Node.TEXT_NODE && !(node.textContent ?? '').trim())
  );
  if (
    meaningfulNodes.length === 1 &&
    meaningfulNodes[0].nodeType === Node.ELEMENT_NODE &&
    (meaningfulNodes[0] as HTMLElement).classList.contains('katex')
  ) {
    p.classList.add('math-plate');
  }
});

/* ---------- 正文插图轻量点击灯箱 ---------- */
let lightboxEl: HTMLElement | null = null;

function openLightbox(src: string, alt: string) {
  if (!lightboxEl) {
    lightboxEl = document.createElement('div');
    lightboxEl.className = 'prose-lightbox';
    lightboxEl.setAttribute('role', 'dialog');
    lightboxEl.setAttribute('aria-modal', 'true');
    lightboxEl.innerHTML = `
      <div class="prose-lightbox-inner">
        <img class="prose-lightbox-img" src="" alt="" />
        <p class="prose-lightbox-cap"></p>
      </div>
    `;
    lightboxEl.addEventListener('click', () => {
      lightboxEl?.classList.remove('is-open');
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') lightboxEl?.classList.remove('is-open');
    });
    document.body.appendChild(lightboxEl);
  }
  const img = lightboxEl.querySelector<HTMLImageElement>('.prose-lightbox-img');
  const cap = lightboxEl.querySelector<HTMLElement>('.prose-lightbox-cap');
  if (img) {
    img.src = src;
    img.alt = alt;
  }
  if (cap) {
    cap.textContent = alt;
    cap.hidden = !alt;
  }
  requestAnimationFrame(() => lightboxEl?.classList.add('is-open'));
}

document.querySelectorAll<HTMLImageElement>('.prose img').forEach((img) => {
  img.addEventListener('click', () => openLightbox(img.src, img.alt || ''));
});

/* ---------- 顶部导航滚动感知 ---------- */
const header = document.querySelector<HTMLElement>('.site-header');
function onScroll() {
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 32);
  }
}
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

applyTheme();
applyCodeTheme();
applyLang();
