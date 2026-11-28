// 1. Countdown (demo date: replace for a real client)
const target = new Date('2027-02-14T11:00:00+05:30');
const elDays = document.querySelector('#cd-days');
const elHours = document.querySelector('#cd-hours');
const elMins = document.querySelector('#cd-mins');
const note = document.querySelector('#cd-note');

function updateCountdown() {
  const diff = target - new Date();
  if (diff <= 0) {
    document.querySelectorAll('.countdown div').forEach((d) => (d.hidden = true));
    note.textContent = 'The celebrations have begun!';
    return;
  }
  elDays.textContent = Math.floor(diff / 86400000);
  elHours.textContent = Math.floor((diff / 3600000) % 24);
  elMins.textContent = Math.floor((diff / 60000) % 60);
}
updateCountdown();
setInterval(updateCountdown, 30000);

// 2. Scroll reveals
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('is-visible'));
}

// 3. GSAP, ScrollTrigger, Lenis (only if loaded and motion is allowed)
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    document.documentElement.classList.add('gsap-on');

    let tick;
    let lenis;

    if (window.Lenis) {
      lenis = new Lenis();
      lenis.on('scroll', ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    gsap.to('.progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true },
    });

    gsap.to('.hero-bg', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });

    gsap.to('.timeline-line', {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 70%', scrub: true },
    });

    return () => {
      document.documentElement.classList.remove('gsap-on');
      if (tick) gsap.ticker.remove(tick);
      if (lenis) lenis.destroy();
    };
  });
}
