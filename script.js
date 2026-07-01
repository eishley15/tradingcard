(function () {
  const card    = document.getElementById('card');
  const inner   = document.getElementById('cardInner');
  const scene   = document.querySelector('.card-scene');
  const hint    = document.getElementById('hint');

  const isHoverDevice = window.matchMedia('(hover: hover)').matches;

  function triggerGlow() {
    inner.classList.add('flipping');
    setTimeout(() => inner.classList.remove('flipping'), 750);
  }

  if (isHoverDevice) {
    let isFlipped = false;
    scene.addEventListener('mouseenter', () => {
      triggerGlow();
      if (hint) hint.style.display = 'none';
    });
    scene.addEventListener('mouseleave', triggerGlow);
    card.addEventListener('click', () => {
      isFlipped = !isFlipped;
      inner.classList.toggle('flipped', isFlipped);
    });
    return; // desktop: CSS hover handles the flip
  }

  // ---- touch / non-hover: swipe-to-flip + drag-to-tilt ----

  const SWIPE_DIST      = 70;   // px — distance that counts as a flip swipe
  const SWIPE_VELOCITY  = 0.5;  // px/ms — a fast flick counts even if short
  const MAX_TURN        = 170;  // deg — how far the flip preview travels while dragging
  const MAX_TILT        = 18;   // deg — max up/down tilt from vertical drag

  let pointerId = null;
  let isFlipped = false;
  let moved     = false;
  let startX = 0, startY = 0;
  let lastX = 0, lastY = 0, lastT = 0;
  let velocityX = 0;

  function currentBaseY() { return isFlipped ? 180 : 0; }

  function setFlipped(flipped) {
    const changed = flipped !== isFlipped;
    isFlipped = flipped;
    inner.classList.toggle('flipped', isFlipped);
    if (changed) {
      inner.classList.add('flipping');
      card.classList.remove('lifting');
      void card.offsetWidth;
      card.classList.add('lifting');
      setTimeout(() => {
        inner.classList.remove('flipping');
        card.classList.remove('lifting');
      }, 750);
    }
    if (hint) hint.style.display = 'none';
  }

  card.addEventListener('pointerdown', (e) => {
    if (pointerId !== null) return;
    pointerId = e.pointerId;
    card.setPointerCapture(pointerId);
    moved = false;
    startX = lastX = e.clientX;
    startY = lastY = e.clientY;
    lastT = performance.now();
    velocityX = 0;
    inner.classList.add('dragging');
  });

  card.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pointerId) return;
    const x = e.clientX, y = e.clientY;
    const dx = x - startX, dy = y - startY;

    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;

    const now = performance.now();
    const dt = Math.max(1, now - lastT);
    velocityX = (x - lastX) / dt;
    lastX = x; lastY = y; lastT = now;

    const turn = Math.max(-MAX_TURN, Math.min(MAX_TURN, dx * 0.8));
    const tilt = Math.max(-MAX_TILT, Math.min(MAX_TILT, -dy * 0.15));
    const rotY = currentBaseY() + (isFlipped ? -turn : turn);

    inner.style.transform = `rotateX(${tilt}deg) rotateY(${rotY}deg)`;
  });

  function endDrag(e) {
    if (e.pointerId !== pointerId) return;
    pointerId = null;
    inner.classList.remove('dragging');
    inner.style.transform = ''; // let CSS transition spring back to rest

    const dx = lastX - startX;
    const isSwipe = Math.abs(dx) > SWIPE_DIST || Math.abs(velocityX) > SWIPE_VELOCITY;

    if (isSwipe || !moved) {
      setFlipped(!isFlipped);
    }
    // small drag that wasn't a swipe: just springs back, no state change
  }

  card.addEventListener('pointerup', endDrag);
  card.addEventListener('pointercancel', endDrag);

  card.addEventListener('keydown', (e) => {
    if (['Enter', ' ', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
      setFlipped(!isFlipped);
    }
  });
})();