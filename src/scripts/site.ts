/**
 * Site-wide behaviour (progressive enhancement – everything works without JS except autoplay):
 *  - header state on scroll, mobile menu
 *  - reveal-on-scroll
 *  - lazy background/reel videos: load + play only when visible, pause when off-screen
 *  - pause button for hero video (WCAG 2.2.2)
 *  - counters, reel modal, photo lightbox, horizontal rails
 */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const inViewport = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.top < window.innerHeight && r.bottom > 0;
};
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

/* Header ------------------------------------------------------------------ */
const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* Mobile menu ------------------------------------------------------------- */
const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
const behindMenu = ['main', '.site-footer', '.main-nav', '.brand', '.header-phone', '.header-actions > .btn']
  .map((sel) => document.querySelector<HTMLElement>(sel))
  .filter((el): el is HTMLElement => !!el);
const setMenu = (open: boolean) => {
  document.body.classList.toggle('nav-open', open);
  toggle?.setAttribute('aria-expanded', String(open));
  toggle?.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
  if (menu) menu.inert = !open;
  behindMenu.forEach((el) => (el.inert = open));
  if (open) menu?.querySelector<HTMLElement>('a')?.focus();
};
toggle?.setAttribute('aria-label', 'Otwórz menu');
if (menu) menu.inert = true;
toggle?.addEventListener('click', () => setMenu(!document.body.classList.contains('nav-open')));
menu?.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
    setMenu(false);
    toggle?.focus();
  }
});
window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => e.matches && setMenu(false));

/* Reveal ------------------------------------------------------------------ */
const revealEls = document.querySelectorAll<HTMLElement>('.reveal');
revealEls.forEach((el) => inViewport(el) && el.classList.add('is-visible'));
document.documentElement.classList.add('js-ready');
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          el.classList.add('is-visible');
          io.unobserve(el);
          // Once revealed, drop the reveal classes so the element's own transitions
          // (e.g. card hover lift) are no longer overridden.
          window.setTimeout(() => {
            el.classList.remove('reveal', 'is-visible', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3');
          }, 1300);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

/* Videos ------------------------------------------------------------------ */
const pickSource = (v: HTMLVideoElement) => {
  const { src, srcHd, srcMobile } = v.dataset;
  const portraitScreen = window.matchMedia('(orientation: portrait) and (max-width: 1100px)').matches;
  if (srcMobile && portraitScreen) return srcMobile;
  if (srcHd && window.innerWidth * Math.min(window.devicePixelRatio || 1, 2) > 1600) return srcHd;
  return src;
};
const userPaused = new WeakSet<HTMLVideoElement>();
const visibleVideos = new Set<HTMLVideoElement>();
const play = (v: HTMLVideoElement) => {
  if (userPaused.has(v) || document.hidden) return;
  if (!v.getAttribute('src')) {
    const s = pickSource(v);
    if (!s) return;
    v.addEventListener('playing', () => v.classList.add('is-playing'), { once: true });
    v.src = s;
  }
  v.play().catch(() => {
    /* autoplay blocked – poster stays visible */
  });
};
const autoVideos = document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]');
// Background videos are decorative; with reduced motion or data saver we keep the poster.
const allowAutoplay = !reduceMotion && !saveData;
if (allowAutoplay && 'IntersectionObserver' in window) {
  const onEntries = (entries: IntersectionObserverEntry[]) => {
    for (const entry of entries) {
      const v = entry.target as HTMLVideoElement;
      if (entry.isIntersecting) {
        visibleVideos.add(v);
        play(v);
      } else {
        visibleVideos.delete(v);
        if (!v.paused) v.pause();
      }
    }
  };
  // Background loops start just before they scroll in; reel cards only when mostly visible.
  const bgObserver = new IntersectionObserver(onEntries, { rootMargin: '150px 0px', threshold: 0.01 });
  const cardObserver = new IntersectionObserver(onEntries, { threshold: 0.6 });
  autoVideos.forEach((v) => (v.dataset.autoplay === 'card' ? cardObserver : bgObserver).observe(v));
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) autoVideos.forEach((v) => !v.paused && v.pause());
  else visibleVideos.forEach((v) => play(v));
});

// Pause / play toggle for hero background
document.querySelectorAll<HTMLButtonElement>('[data-video-toggle]').forEach((btn) => {
  const v = btn.parentElement?.querySelector<HTMLVideoElement>('video[data-bg]');
  if (!v) return;
  const sync = (paused: boolean) => btn.setAttribute('aria-pressed', String(paused));
  if (!allowAutoplay) sync(true);
  btn.addEventListener('click', () => {
    if (v.paused) {
      userPaused.delete(v);
      play(v);
      sync(false);
    } else {
      userPaused.add(v);
      v.pause();
      sync(true);
    }
  });
});

/* Counters ---------------------------------------------------------------- */
const counters = document.querySelectorAll<HTMLElement>('[data-count]');
if (counters.length && 'IntersectionObserver' in window && !reduceMotion) {
  const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  const cio = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        cio.unobserve(el);
        const target = Number(el.dataset.count);
        const start = performance.now();
        const dur = 1600;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = fmt(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        el.textContent = fmt(0);
        requestAnimationFrame(tick);
      }
    },
    { threshold: 0.6 },
  );
  counters.forEach((c) => cio.observe(c));
}

/* Dialog helpers ---------------------------------------------------------- */
const closeOnBackdrop = (d: HTMLDialogElement) => {
  d.addEventListener('click', (e) => {
    if (e.target === d) d.close();
  });
  d.querySelectorAll('[data-modal-close]').forEach((b) => b.addEventListener('click', () => d.close()));
};

/* Reel modal -------------------------------------------------------------- */
const reelModal = document.querySelector<HTMLDialogElement>('[data-reel-modal]');
const reelDataEl = document.getElementById('reel-data');
if (reelModal && reelDataEl) {
  type Reel = { title: string; place: string; role: string; category: string; summary: string; points: string[]; instagram: string };
  const data = JSON.parse(reelDataEl.textContent || '{}') as Record<string, Reel>;
  const video = reelModal.querySelector<HTMLVideoElement>('[data-reel-video]')!;
  const $ = (sel: string) => reelModal.querySelector<HTMLElement>(sel)!;
  let opener: HTMLElement | null = null;
  closeOnBackdrop(reelModal);
  reelModal.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    opener?.focus();
  });
  document.addEventListener('click', (e) => {
    const trigger = (e.target as HTMLElement).closest<HTMLElement>('[data-reel]');
    if (!trigger) return;
    const slug = trigger.dataset.reel!;
    const r = data[slug];
    if (!r) return;
    e.preventDefault();
    opener = trigger;
    $('[data-reel-title]').textContent = r.title;
    $('[data-reel-role]').textContent = r.role;
    $('[data-reel-meta]').textContent = [r.place, r.category].filter(Boolean).join(' · ');
    $('[data-reel-summary]').textContent = r.summary;
    const ul = $('[data-reel-points]');
    ul.replaceChildren(...r.points.map((p) => Object.assign(document.createElement('li'), { textContent: p })));
    ul.hidden = r.points.length === 0;
    ($('[data-reel-ig]') as HTMLAnchorElement).href = r.instagram;
    video.poster = `/media/video/reel-${slug}.jpg`;
    video.src = `/media/video/reel-${slug}.mp4`;
    reelModal.showModal();
    video.play().catch(() => {});
  });
}

/* Lightbox ---------------------------------------------------------------- */
const lightbox = document.querySelector<HTMLDialogElement>('[data-lightbox]');
if (lightbox) {
  const img = lightbox.querySelector<HTMLImageElement>('img')!;
  const caption = lightbox.querySelector<HTMLElement>('[data-lightbox-caption]')!;
  const counter = lightbox.querySelector<HTMLElement>('[data-lightbox-counter]')!;
  let group: HTMLAnchorElement[] = [];
  let index = 0;
  let opener: HTMLElement | null = null;
  const show = (i: number) => {
    index = (i + group.length) % group.length;
    const a = group[index];
    img.src = a.href;
    img.alt = a.dataset.alt || '';
    caption.textContent = a.dataset.caption || a.dataset.alt || '';
    counter.textContent = `${index + 1} / ${group.length}`;
  };
  closeOnBackdrop(lightbox);
  lightbox.addEventListener('close', () => opener?.focus());
  lightbox.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => show(index - 1));
  lightbox.querySelector('[data-lightbox-next]')?.addEventListener('click', () => show(index + 1));
  lightbox.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  let touchX = 0;
  lightbox.addEventListener('touchstart', (e) => (touchX = e.touches[0].clientX), { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
  });
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-lightbox-item]');
    if (!a) return;
    e.preventDefault();
    opener = a;
    const name = a.dataset.lightboxItem;
    group = Array.from(document.querySelectorAll<HTMLAnchorElement>(`a[data-lightbox-item="${name}"]`)).filter((el) => el.offsetParent !== null);
    lightbox.showModal();
    show(Math.max(0, group.indexOf(a)));
  });
}

/* Horizontal rails -------------------------------------------------------- */
document.querySelectorAll<HTMLElement>('[data-rail]').forEach((wrap) => {
  const rail = wrap.querySelector<HTMLElement>('[data-rail-track]');
  if (!rail) return;
  const step = () => (rail.firstElementChild as HTMLElement | null)?.offsetWidth ?? 280;
  wrap.querySelector('[data-rail-prev]')?.addEventListener('click', () => rail.scrollBy({ left: -(step() + 18) * 2, behavior: reduceMotion ? 'auto' : 'smooth' }));
  wrap.querySelector('[data-rail-next]')?.addEventListener('click', () => rail.scrollBy({ left: (step() + 18) * 2, behavior: reduceMotion ? 'auto' : 'smooth' }));
});

/* Filters (realizacje) ---------------------------------------------------- */
document.querySelectorAll<HTMLElement>('[data-filter-group]').forEach((groupEl) => {
  const targetSel = groupEl.dataset.filterGroup!;
  const buttons = groupEl.querySelectorAll<HTMLButtonElement>('[data-filter]');
  buttons.forEach((btn) =>
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter!;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      document.querySelectorAll<HTMLElement>(`${targetSel} [data-category]`).forEach((item) => {
        item.hidden = f !== 'all' && item.dataset.category !== f;
      });
    }),
  );
});

// Photo duo on the home page: the front photo drifts a little against the back one while scrolling.
const duos = document.querySelectorAll<HTMLElement>('[data-duo]');
if (duos.length && !reduceMotion) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    duos.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const progress = (r.top + r.height / 2 - vh / 2) / vh; // ≈ -1 … 1
      el.style.setProperty('--duo', `${Math.max(-1, Math.min(1, progress)) * 40}px`);
    });
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}
