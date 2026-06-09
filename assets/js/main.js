(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  const initHeader = () => {
    const header = document.querySelector('[data-header]');
    if (!header) return;
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const currentY = window.scrollY;
      if (currentY > 120 && currentY > lastY) header.classList.add('is-hidden');
      else header.classList.remove('is-hidden');
      lastY = currentY;
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
  };

  const prepareCastPath = () => {
    const path = document.querySelector('[data-cast-path]');
    if (!path || typeof path.getTotalLength !== 'function') return;
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
  };

  const initFallback = () => {
    const count = document.querySelector('[data-count]');
    if (count) count.textContent = count.dataset.count || '72';
  };

  const initAnimations = () => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: 'power3.out' });

    const castPath = document.querySelector('[data-cast-path]');
    const heroTimeline = gsap.timeline({ defaults: { ease: 'power4.out' } });
    heroTimeline
      .from('.site-header', { yPercent: -120, duration: .9 })
      .from('.hero-eyebrow', { y: 20, opacity: 0, duration: .65 }, .15)
      .from('.hero-line > span', { yPercent: 115, stagger: .12, duration: 1.15 }, .2)
      .from('.hero-bottom', { y: 28, opacity: 0, duration: .8 }, .7)
      .from('.hero-meta', { opacity: 0, duration: .7 }, .75)
      .to(castPath, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, .15)
      .from('.hero-orbit', { scale: .75, opacity: 0, stagger: .15, duration: 1.2 }, .3)
      .from('.hero-pulse span', { scaleY: .1, stagger: .06, repeat: 3, yoyo: true, duration: .12 }, .7);

    const heroMedia = gsap.matchMedia();
    heroMedia.add('(min-width: 701px)', () => {
      gsap.to('.hero-content', {
        yPercent: 22,
        opacity: .22,
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.to('.hero-orbit--one', {
        rotate: 65,
        xPercent: 8,
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
      });
    });
    heroMedia.add('(max-width: 700px)', () => {
      gsap.to('.hero-content', {
        yPercent: 8,
        opacity: .58,
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.to('.hero-orbit--one', {
        rotate: 28,
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
      });
    });

    gsap.from('.question h2', {
      y: 120,
      opacity: 0,
      duration: 1.2,
      scrollTrigger: { trigger: '.question-stage', start: 'top 78%' }
    });
    gsap.from('.question-notes span', {
      y: 20,
      opacity: 0,
      stagger: .12,
      scrollTrigger: { trigger: '.question-notes', start: 'top 86%' }
    });

    gsap.utils.toArray('.water-lines span').forEach((line, index) => {
      gsap.to(line, {
        xPercent: index % 2 ? 24 : -24,
        scrollTrigger: { trigger: '.no-fish', start: 'top bottom', end: 'bottom top', scrub: 1.2 }
      });
    });
    gsap.from('.signal', {
      scale: .85,
      opacity: 0,
      stagger: .18,
      scrollTrigger: { trigger: '.no-fish-visual', start: 'top 65%' }
    });

    const verificationStage = document.querySelector('[data-verification-stage]');
    if (verificationStage) {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 901px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: verificationStage,
            start: 'top top',
            end: '+=180%',
            scrub: 1,
            pin: true,
            anticipatePin: 1
          }
        });
        tl.fromTo('[data-raw-thought]', { opacity: 1, scale: 1 }, { opacity: .15, scale: .8, xPercent: -18, duration: 1 })
          .from('[data-shard]', { opacity: 0, scale: .6, x: () => gsap.utils.random(-150, 150), y: () => gsap.utils.random(-100, 100), stagger: .08, duration: 1 }, .2)
          .fromTo('[data-verification-card]', { opacity: 0, scale: .65, rotateY: -12 }, { opacity: 1, scale: 1, rotateY: 0, duration: 1.2 }, .55)
          .to('[data-shard]', { opacity: .18, scale: .85, duration: .8 }, 1.2);
      });
      mm.add('(max-width: 900px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: verificationStage, start: 'top 78%', once: true }
        });
        tl.from('[data-raw-thought]', { y: 36, opacity: 0, duration: .75 })
          .from('[data-shard]', { y: 18, opacity: 0, stagger: .08, duration: .55 }, '-=.35')
          .from('[data-verification-card]', { y: 70, opacity: 0, duration: .9 }, '-=.15');
      });
    }

    const patternStage = document.querySelector('[data-pattern-stage]');
    if (patternStage) {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 901px)', () => {
        const logs = gsap.utils.toArray('[data-mini-log]');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: patternStage,
            start: 'top top',
            end: '+=170%',
            scrub: 1,
            pin: true,
            anticipatePin: 1
          }
        });
        tl.from(logs, { x: -120, opacity: 0, stagger: .12, duration: .9 })
          .to(logs, { x: 390, y: (i) => (i - 1.5) * 12, scale: .25, opacity: 0, stagger: .06, duration: 1.2 }, .9)
          .from('[data-pattern-card]', { scale: .72, opacity: 0, x: 100, duration: 1.1 }, 1.15);
      });
      mm.add('(max-width: 900px)', () => {
        const logs = gsap.utils.toArray('[data-mini-log]');
        const tl = gsap.timeline({
          scrollTrigger: { trigger: patternStage, start: 'top 80%', once: true }
        });
        tl.from(logs, { y: 30, opacity: 0, stagger: .09, duration: .55 })
          .from('[data-pattern-card]', { y: 70, opacity: 0, duration: .9 }, '-=.05');
      });
    }

    gsap.from('.match-bars b', {
      scaleX: 0,
      stagger: .12,
      duration: 1,
      scrollTrigger: { trigger: '.match-bars', start: 'top 80%' }
    });

    const countNode = document.querySelector('[data-count]');
    if (countNode) {
      const target = Number(countNode.dataset.count || 72);
      const counter = { value: 0 };
      gsap.to(counter, {
        value: target,
        duration: 1.4,
        ease: 'power2.out',
        onUpdate: () => { countNode.textContent = Math.round(counter.value); },
        scrollTrigger: { trigger: '.similarity-score', start: 'top 80%', once: true }
      });
    }

    const loopSection = document.querySelector('.loop');
    const loopTrack = document.querySelector('.loop-track');
    if (loopSection && loopTrack) {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 701px)', () => {
        const distance = () => Math.max(0, loopTrack.scrollWidth - window.innerWidth + window.innerWidth * .08);
        gsap.to(loopTrack, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: loopSection,
            start: 'top top',
            end: () => `+=${distance() + window.innerHeight}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true
          }
        });
      });
      mm.add('(max-width: 700px)', () => {
        gsap.from('.loop-item', {
          y: 42,
          opacity: 0,
          stagger: .1,
          duration: .65,
          scrollTrigger: { trigger: loopTrack, start: 'top 82%', once: true }
        });
      });
    }

    gsap.from('.manifesto h2', {
      y: 120,
      opacity: 0,
      duration: 1.2,
      scrollTrigger: { trigger: '.manifesto', start: 'top 65%' }
    });
    gsap.from('.manifesto-copy p', {
      y: 24,
      opacity: 0,
      stagger: .14,
      scrollTrigger: { trigger: '.manifesto-copy', start: 'top 80%' }
    });

    gsap.to('.join-marquee', {
      xPercent: -50,
      ease: 'none',
      scrollTrigger: { trigger: '.join', start: 'top bottom', end: 'bottom top', scrub: 1 }
    });
    gsap.from('.join-content > *', {
      y: 55,
      opacity: 0,
      stagger: .12,
      scrollTrigger: { trigger: '.join-content', start: 'top 75%' }
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    prepareCastPath();
    if (hasGSAP && !prefersReducedMotion) initAnimations();
    else initFallback();
  });

  window.addEventListener('load', () => {
    if (hasGSAP && !prefersReducedMotion && typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  }, { once: true });
})();
