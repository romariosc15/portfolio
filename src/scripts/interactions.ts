// Module scope keeps these names from clashing with window globals such as focus.
export {};

const header = document.querySelector<HTMLElement>('[data-header]');
const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 40);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// Scroll reveal: section content fades and rises into place once, the first time it enters the
// viewport. Content is only hidden after this script runs (html.reveal-ready), so it stays
// visible without JavaScript, and CSS skips it all with reduced motion. The hero is left out so
// the first screen paints immediately.
const revealTargets = [
  ...document.querySelectorAll<HTMLElement>(
    [
      '.section-head',
      '.experience-aside',
      '.stat-card',
      '.timeline-item',
      '.project-rail',
      '.work-footer',
      '.edu-card',
      '.contact .eyebrow',
      '.contact-title',
      '.contact-lead',
      '.contact-email',
      '.contact-card',
    ].join(', '),
  ),
];
if (revealTargets.length && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      // Elements that enter together, such as a row of cards, follow one another in page order.
      // An element that enters alone starts at once.
      const entering = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => entry.target as HTMLElement)
        .sort((a, b) => revealTargets.indexOf(a) - revealTargets.indexOf(b));
      entering.forEach((target, order) => {
        target.style.setProperty('--reveal-order', String(Math.min(order, 5)));
        target.classList.add('is-revealed');
        revealObserver.unobserve(target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  revealTargets.forEach((target) => revealObserver.observe(target));
  document.documentElement.classList.add('reveal-ready');
}

// Pause control for the looping hero animations (WCAG 2.2.2), remembered per visitor.
const motionToggle = document.querySelector<HTMLButtonElement>('[data-motion-toggle]');
if (motionToggle) {
  const storageKey = 'motion-paused';
  const setPaused = (paused: boolean) => {
    document.documentElement.classList.toggle('motion-paused', paused);
    motionToggle.setAttribute('aria-pressed', String(paused));
  };
  let saved = false;
  try {
    saved = localStorage.getItem(storageKey) === 'true';
  } catch {
    // Storage can be blocked; the animations just start unpaused.
  }
  setPaused(saved);
  motionToggle.addEventListener('click', () => {
    const paused = motionToggle.getAttribute('aria-pressed') !== 'true';
    setPaused(paused);
    try {
      localStorage.setItem(storageKey, String(paused));
    } catch {
      // Ignore: the choice still applies to this visit.
    }
  });
  motionToggle.hidden = false;
}

// Mobile menu disclosure.
const menuToggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
if (header && menuToggle && menu) {
  const setMenu = (open: boolean) => {
    header.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuToggle.addEventListener('click', () =>
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'),
  );
  menu.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });
}

// Navigation: mark the link of the section in view with aria-current.
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.header-nav a[href^="#"]')];
const navSections = navLinks
  .map((link) => document.querySelector<HTMLElement>(link.hash))
  .filter((section): section is HTMLElement => section !== null);
if (navSections.length) {
  let currentId = '';
  const updateNav = () => {
    // The section whose top has passed 40% of the viewport; none while in the hero.
    const line = window.innerHeight * 0.4;
    let id = '';
    for (const section of navSections) {
      if (section.getBoundingClientRect().top <= line) id = section.id;
    }
    // At the very bottom the last section wins even if it is short.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      id = navSections.at(-1)!.id;
    }
    if (id === currentId) return;
    currentId = id;
    navLinks.forEach((link) => {
      if (link.hash === `#${id}`) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  let navFrame = 0;
  const scheduleNav = () => {
    cancelAnimationFrame(navFrame);
    navFrame = requestAnimationFrame(updateNav);
  };
  window.addEventListener('scroll', scheduleNav, { passive: true });
  window.addEventListener('resize', scheduleNav);
  updateNav();
}

// Experience: highlight the role being read.
const jobs = [...document.querySelectorAll<HTMLElement>('[data-job]')];
const focusPanel = document.querySelector<HTMLElement>('[data-experience-focus]');
if (jobs.length && focusPanel) {
  const number = focusPanel.querySelector('[data-focus-number]');
  const company = focusPanel.querySelector('[data-focus-company]');
  const period = focusPanel.querySelector('[data-focus-period]');
  const activate = (job: HTMLElement) => {
    jobs.forEach((item) => item.classList.toggle('is-active', item === job));
    if (number) number.textContent = job.dataset.number || '';
    if (company) company.textContent = job.dataset.company || '';
    if (period) period.textContent = job.dataset.period || '';
    focusPanel.className = `experience-focus tone-${job.dataset.tone}`;
    const step = jobs.indexOf(job);
    focusPanel
      .querySelectorAll('.focus-dots i')
      .forEach((dot, index) => dot.classList.toggle('is-on', index === step));
  };
  // The active role is the last one whose top has reached the reading line, 55% down the
  // viewport. It is recomputed on every scroll frame: an IntersectionObserver on a middle band
  // only fired when a role entered it, so the highlight lagged a role behind and never
  // reached the last one.
  let activeJob: HTMLElement | null = null;
  const updateActiveJob = () => {
    const readingLine = window.innerHeight * 0.55;
    let current = jobs[0];
    for (const job of jobs) {
      if (job.getBoundingClientRect().top <= readingLine) current = job;
    }
    if (current === activeJob) return;
    activeJob = current;
    activate(current);
  };
  let jobFrame = 0;
  const scheduleJobUpdate = () => {
    cancelAnimationFrame(jobFrame);
    jobFrame = requestAnimationFrame(updateActiveJob);
  };
  window.addEventListener('scroll', scheduleJobUpdate, { passive: true });
  window.addEventListener('resize', scheduleJobUpdate);
  updateActiveJob();
}

// Project carousel: buttons, counter and progress on top of the native scroll-snap rail.
const rail = document.querySelector<HTMLElement>('[data-carousel]');
const controls = document.querySelector<HTMLElement>('[data-carousel-controls]');
if (rail && controls) {
  const slides = [...rail.querySelectorAll<HTMLElement>('.project-list > li')];
  const previous = controls.querySelector<HTMLButtonElement>('[data-carousel-previous]')!;
  const next = controls.querySelector<HTMLButtonElement>('[data-carousel-next]')!;
  const current = controls.querySelector<HTMLElement>('[data-carousel-current]')!;
  const progress = controls.querySelector<HTMLElement>('[data-carousel-progress]')!;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Distance from each slide to the rail's snap line (its left padding edge).
  const offsetOf = (slide: HTMLElement) =>
    slide.getBoundingClientRect().left -
    rail.getBoundingClientRect().left -
    parseFloat(getComputedStyle(rail).paddingLeft);
  const maxScroll = () => rail.scrollWidth - rail.clientWidth;

  // Scroll positions where the rail can rest: each slide's start, clamped to the scrollable
  // range. On wide screens the last slides share the end position, so duplicates are merged.
  const stops = () => {
    const max = maxScroll();
    const positions = slides
      .map((slide) => Math.min(max, Math.max(0, rail.scrollLeft + offsetOf(slide))))
      .sort((a, b) => a - b);
    // Keep exact (possibly fractional) values so the rail lands on the browser's snap points.
    return positions.filter(
      (position, index) => index === 0 || position - positions[index - 1] > 1,
    );
  };
  const nearestStop = (positions: number[], target: number) =>
    positions.reduce(
      (best, position, index) =>
        Math.abs(position - target) < Math.abs(positions[best] - target) ? index : best,
      0,
    );
  // Settling after a drag is animated here with snapping still off. Chrome re-snaps instantly
  // when snapping is re-enabled mid-animation, so it only comes back once the rail is at rest
  // on a snap position.
  let settleFrame = 0;
  const stopSettling = () => {
    cancelAnimationFrame(settleFrame);
    rail.style.scrollSnapType = '';
  };
  const settleTo = (target: number) => {
    cancelAnimationFrame(settleFrame);
    const from = rail.scrollLeft;
    const delta = target - from;
    const finish = () => {
      rail.scrollLeft = target;
      rail.style.scrollSnapType = '';
    };
    if (reduceMotion.matches || Math.abs(delta) < 1) return finish();
    const duration = Math.min(450, 220 + Math.abs(delta) * 0.3);
    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      rail.scrollLeft = from + delta * (1 - (1 - progress) ** 3); // Ease-out cubic.
      if (progress < 1) settleFrame = requestAnimationFrame(step);
      else finish();
    };
    settleFrame = requestAnimationFrame(step);
  };
  const scrollToPosition = (left: number) => {
    stopSettling();
    rail.scrollTo({ left, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  };

  let activeIndex = -1;
  const update = () => {
    const atStart = rail.scrollLeft <= 1;
    const atEnd = rail.scrollLeft >= maxScroll() - 1;
    let index = 0;
    if (atEnd) index = slides.length - 1;
    else {
      let closest = Infinity;
      slides.forEach((slide, position) => {
        const distance = Math.abs(offsetOf(slide));
        if (distance < closest) {
          closest = distance;
          index = position;
        }
      });
    }
    previous.disabled = atStart;
    next.disabled = atEnd;
    progress.style.width = `${((index + 1) / slides.length) * 100}%`;
    // Only touch the live region when the project changes, so scrolling stays quiet.
    if (index !== activeIndex) {
      activeIndex = index;
      current.textContent = String(index + 1);
    }
  };

  next.addEventListener('click', () => {
    const position = stops().find((stop) => stop > rail.scrollLeft + 2);
    if (position !== undefined) scrollToPosition(position);
  });
  previous.addEventListener('click', () => {
    const position = stops().findLast((stop) => stop < rail.scrollLeft - 2);
    if (position !== undefined) scrollToPosition(position);
  });
  let frame = 0;
  const scheduleUpdate = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  };
  rail.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);

  // Mouse drag. Touch and pens already scroll natively, so only a mouse needs this.
  // Snapping is paused while dragging. On release the rail settles on a project chosen from
  // the gesture's direction and speed, so a short flick moves on instead of springing back.
  const dragThreshold = 6;
  const minimumSwipe = 40;
  const momentum = 220; // Milliseconds of the release speed projected forward.
  let pointerId: number | null = null;
  let startX = 0;
  let startScroll = 0;
  let dragged = false;
  let held: HTMLElement | null = null;
  let samples: { time: number; x: number }[] = [];
  rail.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    pointerId = event.pointerId;
    startX = event.clientX;
    startScroll = rail.scrollLeft;
    dragged = false;
    held = (event.target as HTMLElement).closest('.project-button');
    samples = [{ time: event.timeStamp, x: event.clientX }];
  });
  rail.addEventListener('pointermove', (event) => {
    if (event.pointerId !== pointerId) return;
    const distance = event.clientX - startX;
    if (!dragged && Math.abs(distance) < dragThreshold) return;
    if (!dragged) {
      dragged = true;
      cancelAnimationFrame(settleFrame);
      // Capture only once dragging starts, so a plain click still reaches the card.
      rail.setPointerCapture(event.pointerId);
      rail.style.scrollSnapType = 'none';
      rail.classList.add('is-dragging');
      // Keep the grabbed card in its hover state, so it does not drop when hover is lost.
      held?.classList.add('is-held');
      window.getSelection()?.removeAllRanges();
    }
    rail.scrollLeft = startScroll - distance;
    samples.push({ time: event.timeStamp, x: event.clientX });
    samples = samples.filter((sample) => event.timeStamp - sample.time <= 100);
  });
  const endDrag = (event: PointerEvent) => {
    if (event.pointerId !== pointerId) return;
    pointerId = null;
    if (!dragged) return;
    rail.classList.remove('is-dragging');
    held?.classList.remove('is-held');
    // The click that follows this release is swallowed below; clear the flag afterwards so a
    // drag that ends outside the rail never blocks a later keyboard click.
    window.setTimeout(() => (dragged = false));

    // Pointer speed over the last 100 ms, in px/ms; a pause before release means no momentum.
    const first = samples[0];
    const last = samples.at(-1)!;
    const elapsed = last.time - first.time;
    const velocity =
      elapsed > 0 && event.timeStamp - last.time < 80 ? (last.x - first.x) / elapsed : 0;
    const positions = stops();
    const projected = rail.scrollLeft - velocity * momentum;
    let target = nearestStop(positions, projected);
    // A deliberate drag always moves at least one project in its direction.
    const start = nearestStop(positions, startScroll);
    const distance = event.clientX - startX;
    if (target === start && Math.abs(distance) >= minimumSwipe) {
      target = Math.min(positions.length - 1, Math.max(0, start + (distance < 0 ? 1 : -1)));
    }
    settleTo(positions[target]);
  };
  rail.addEventListener('pointerup', endDrag);
  rail.addEventListener('pointercancel', endDrag);
  // A drag must not also open the project under the cursor.
  rail.addEventListener(
    'click',
    (event) => {
      if (!dragged) return;
      event.preventDefault();
      event.stopPropagation();
    },
    true,
  );
  // Stop the browser's native image drag from hijacking the gesture.
  rail.addEventListener('dragstart', (event) => event.preventDefault());

  rail.classList.add('is-enhanced');
  controls.hidden = false;
  update();
}

// Project details dialog. Native dialogs restore focus to the trigger on close.
const dialog = document.querySelector<HTMLDialogElement>('#project-dialog');
if (dialog) {
  document.querySelectorAll<HTMLButtonElement>('[data-project]').forEach((button) =>
    button.addEventListener('click', () => {
      dialog.querySelector('#dialog-title')!.textContent = button.dataset.title || '';
      dialog.querySelector('[data-dialog-description]')!.textContent =
        button.dataset.description || '';
      dialog.querySelector('[data-dialog-tools]')!.textContent = button.dataset.tools || '';
      // Each link shows only when the project has that address.
      const setLink = (selector: string, url: string | undefined) => {
        const link = dialog.querySelector<HTMLAnchorElement>(selector)!;
        link.hidden = !url;
        if (url) link.href = url;
        else link.removeAttribute('href');
      };
      setLink('[data-dialog-demo]', button.dataset.demo);
      setLink('[data-dialog-link]', button.dataset.url);
      dialog.showModal();
    }),
  );
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      dialog.close();
  });
}

// Local time next to the time zone in the contact section.
const clock = document.querySelector<HTMLElement>('[data-local-time]');
if (clock) {
  const format = new Intl.DateTimeFormat('en-US', {
    timeZone: clock.dataset.zone,
    hour: 'numeric',
    minute: '2-digit',
  });
  const tick = () => {
    clock.textContent = `${format.format(new Date())} local time`;
    clock.hidden = false;
  };
  tick();
  window.setInterval(tick, 30_000);
}
