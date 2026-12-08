import { useEffect, useRef, useState } from 'react';

// How far (px) from an item's edge the orb still lights it up.
const REACH = 30;
// The head sits exactly on the pointer, because it stands in for the cursor.
// Each tail piece covers this fraction of the gap to the piece ahead per frame:
// lower = longer tail.
const FOLLOW_CHAIN = 0.34;
// Appear quickly (the cursor is hidden, so something must show at once); fade out gently.
const FADE_IN = 0.45;
const FADE_OUT = 0.14;
// Hue sweeps from cyan on the left of the zone to magenta on the right.
const HUE_START = 185;
const HUE_SPAN = 115;

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

const smoothstep = t => t * t * (3 - 2 * t);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && Boolean(window.matchMedia) && window.matchMedia(REDUCED_MOTION).matches;

// Tracks the visitor's motion preference live, so the effect switches off (and the
// stylesheet gives the cursor back) if it changes while the page is open.
function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion);

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const query = window.matchMedia(REDUCED_MOTION);
    const update = () => setReduced(query.matches);
    update();
    // Safari before 14 only has the older addListener API.
    if (query.addEventListener) query.addEventListener('change', update);
    else query.addListener(update);
    return () => {
      if (query.removeEventListener) query.removeEventListener('change', update);
      else query.removeListener(update);
    };
  }, []);

  return reduced;
}

/**
 * Makes a small orb, with a short trail, follow the pointer inside the returned
 * ref's element. The stylesheet hides the real cursor there, so the orb's head
 * tracks the pointer exactly.
 *
 *   trailSelector: the orb's pieces, head first. Each is moved with a transform;
 *                  every piece chases the one before it, which makes the trail.
 *   itemSelector:  elements that react when the orb is close. Each gets --near
 *                  (0..1) as a CSS custom property.
 *
 * The zone itself gets --glow-hue (deg), --glow (0..1 visibility) and the class
 * is-active while the orb is showing. Does nothing while the visitor prefers
 * reduced motion.
 */
export default function usePointerGlow(itemSelector, trailSelector) {
  const zoneRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const zone = zoneRef.current;
    if (!zone || reducedMotion || !window.requestAnimationFrame) return undefined;

    const trail = Array.from(zone.querySelectorAll(trailSelector)).map(el => ({ el, x: 0, y: 0 }));
    if (!trail.length) return undefined;

    let items = [];
    let frame = 0;
    let inside = false;
    let strength = 0;
    const target = { x: 0, y: 0 };
    // Last pointer position in the viewport, kept so the orb can be re-placed when
    // the page scrolls under a pointer that has not moved.
    const pointer = { x: 0, y: 0 };

    // Item boxes relative to the zone, so they stay valid while the page scrolls.
    const measure = () => {
      const zoneRect = zone.getBoundingClientRect();
      const previous = new Map(items.map(item => [item.el, item.near]));
      items = Array.from(zone.querySelectorAll(itemSelector)).map(el => {
        const r = el.getBoundingClientRect();
        return {
          el,
          left: r.left - zoneRect.left,
          right: r.right - zoneRect.left,
          top: r.top - zoneRect.top,
          bottom: r.bottom - zoneRect.top,
          near: previous.get(el) || 0,
        };
      });
    };

    const clearItems = () => {
      items.forEach(item => {
        item.near = 0;
        item.el.style.removeProperty('--near');
      });
    };

    const tick = () => {
      frame = 0;
      let moving = false;
      trail.forEach((piece, index) => {
        const lead = index === 0 ? target : trail[index - 1];
        const rate = index === 0 ? 1 : FOLLOW_CHAIN;
        const dx = lead.x - piece.x;
        const dy = lead.y - piece.y;
        if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) moving = true;
        piece.x += dx * rate;
        piece.y += dy * rate;
        piece.el.style.transform = `translate3d(${piece.x.toFixed(1)}px, ${piece.y.toFixed(1)}px, 0)`;
      });
      strength += ((inside ? 1 : 0) - strength) * (inside ? FADE_IN : FADE_OUT);

      const head = trail[0];
      const hue = HUE_START + HUE_SPAN * (head.x / (zone.clientWidth || 1));
      zone.style.setProperty('--glow-hue', hue.toFixed(1));
      zone.style.setProperty('--glow', strength.toFixed(3));

      items.forEach(item => {
        const dx = Math.max(item.left - head.x, 0, head.x - item.right);
        const dy = Math.max(item.top - head.y, 0, head.y - item.bottom);
        const closeness = Math.max(0, 1 - Math.hypot(dx, dy) / REACH);
        const near = smoothstep(closeness) * strength;
        if (Math.abs(near - item.near) > 0.004) {
          item.near = near;
          item.el.style.setProperty('--near', near.toFixed(3));
        }
      });

      const fading = Math.abs((inside ? 1 : 0) - strength) > 0.005;
      if (moving || fading) {
        frame = window.requestAnimationFrame(tick);
      } else if (!inside) {
        zone.style.setProperty('--glow', '0');
        zone.classList.remove('is-active');
        clearItems();
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(tick);
    };

    const follow = event => {
      const rect = zone.getBoundingClientRect();
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      target.x = pointer.x - rect.left;
      target.y = pointer.y - rect.top;
      if (!inside) {
        inside = true;
        measure();
        zone.classList.add('is-active');
        // Start where the pointer came in, not where the orb last was.
        if (strength < 0.02) {
          trail.forEach(piece => {
            piece.x = target.x;
            piece.y = target.y;
          });
        }
      }
      schedule();
    };

    const leave = () => {
      inside = false;
      schedule();
    };

    // Scrolling moves the zone under a still pointer without any pointer event.
    // The orb stands in for the cursor, so keep it on the pointer, or switch it
    // off once the zone has scrolled out from under it.
    const handleScroll = () => {
      if (!inside) return;
      const rect = zone.getBoundingClientRect();
      const x = pointer.x - rect.left;
      const y = pointer.y - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        leave();
        return;
      }
      target.x = x;
      target.y = y;
      schedule();
    };

    zone.classList.add('is-interactive');
    zone.addEventListener('pointerenter', follow);
    zone.addEventListener('pointermove', follow);
    zone.addEventListener('pointerdown', follow);
    zone.addEventListener('pointerleave', leave);
    zone.addEventListener('pointercancel', leave);
    window.addEventListener('resize', measure);
    // Capture phase, so scrolling inside any ancestor container is seen too.
    window.addEventListener('scroll', handleScroll, { passive: true, capture: true });

    return () => {
      window.cancelAnimationFrame(frame);
      zone.classList.remove('is-interactive', 'is-active');
      zone.style.setProperty('--glow', '0');
      zone.removeEventListener('pointerenter', follow);
      zone.removeEventListener('pointermove', follow);
      zone.removeEventListener('pointerdown', follow);
      zone.removeEventListener('pointerleave', leave);
      zone.removeEventListener('pointercancel', leave);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', handleScroll, { capture: true });
      clearItems();
    };
  }, [itemSelector, trailSelector, reducedMotion]);

  return zoneRef;
}
