/* Before/After drag-reveal slider
   Works on any .ba-slider element with .ba-before-wrap, .ba-handle, .ba-after img inside */
(function () {
  function initSlider(slider) {
    const beforeWrap = slider.querySelector('.ba-before-wrap');
    const handle = slider.querySelector('.ba-handle');
    const beforeImg = beforeWrap.querySelector('img');
    let dragging = false;

    function setPosition(pct) {
      pct = Math.max(2, Math.min(98, pct));
      beforeWrap.style.width = pct + '%';
      handle.style.left = pct + '%';
      // Keep the before image visually full-size while its wrapper clips it
      const sliderWidth = slider.getBoundingClientRect().width;
      beforeImg.style.width = sliderWidth + 'px';
      slider.setAttribute('aria-valuenow', Math.round(pct));
    }

    function pctFromClientX(clientX) {
      const rect = slider.getBoundingClientRect();
      return ((clientX - rect.left) / rect.width) * 100;
    }

    function onMove(clientX) {
      setPosition(pctFromClientX(clientX));
    }

    slider.addEventListener('mousedown', (e) => {
      dragging = true;
      onMove(e.clientX);
      e.preventDefault();
    });
    window.addEventListener('mousemove', (e) => {
      if (dragging) onMove(e.clientX);
    });
    window.addEventListener('mouseup', () => { dragging = false; });

    slider.addEventListener('touchstart', (e) => {
      dragging = true;
      onMove(e.touches[0].clientX);
    }, { passive: true });
    slider.addEventListener('touchmove', (e) => {
      if (dragging) onMove(e.touches[0].clientX);
    }, { passive: true });
    slider.addEventListener('touchend', () => { dragging = false; });

    // Click anywhere on slider to jump
    slider.addEventListener('click', (e) => {
      if (e.target.closest('.ba-handle-grip')) return;
      onMove(e.clientX);
    });

    // Keyboard accessibility
    slider.setAttribute('role', 'slider');
    slider.setAttribute('tabindex', '0');
    slider.setAttribute('aria-label', 'Before and after headlight comparison. Use left and right arrow keys to reveal.');
    slider.setAttribute('aria-valuemin', '0');
    slider.setAttribute('aria-valuemax', '100');
    let currentPct = 50;
    slider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { currentPct = Math.max(2, currentPct - 5); setPosition(currentPct); }
      if (e.key === 'ArrowRight') { currentPct = Math.min(98, currentPct + 5); setPosition(currentPct); }
    });

    // Init at 50%, and recalc image width on resize
    setPosition(50);
    window.addEventListener('resize', () => setPosition(parseFloat(handle.style.left) || 50));

    // Gentle auto-demo nudge on load (once) to hint interactivity, respecting reduced motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      let nudged = false;
      const nudge = () => {
        if (nudged) return;
        nudged = true;
        let p = 50;
        const dir = 1;
        let step = 0;
        const anim = setInterval(() => {
          step++;
          p += dir * 1.2;
          setPosition(p);
          if (step > 18) { clearInterval(anim); setTimeout(() => setPosition(50), 350); }
        }, 16);
      };
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { nudge(); observer.disconnect(); }
        });
      }, { threshold: 0.5 });
      observer.observe(slider);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.ba-slider').forEach(initSlider);
  });
})();
