'use strict';

// Pass this self-contained function to Playwright's page.evaluate.
// Work only with rendered boxes. Return no text, values, HTML or selectors.
module.exports = function measureGroup({anchor, related, other, axis = 'y'} = {}) {
  if (axis !== 'x' && axis !== 'y') throw new Error('axis must be x or y');
  const seen = new Set();
  function box(selector, role) {
    if (typeof selector !== 'string' || !selector.trim()) {
      throw new Error(role + ' needs a CSS selector');
    }
    let matches;
    try { matches = document.querySelectorAll(selector); }
    catch { throw new Error(role + ' has an invalid selector'); }
    if (matches.length !== 1) throw new Error(role + ' must match exactly one element');
    const element = matches[0];
    if (seen.has(element)) throw new Error('Use distinct elements');
    seen.add(element);
    const rect = element.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0 ||
        getComputedStyle(element).visibility !== 'visible' ||
        (element.checkVisibility && !element.checkVisibility({opacityProperty:true, visibilityProperty:true}))) {
      throw new Error(role + ' has no visible box');
    }
    return rect;
  }
  const a = box(anchor, 'anchor');
  const b = box(related, 'related');
  const c = other === undefined ? null : box(other, 'other');
  const round = value => Math.round(value * 100) / 100;
  function separation(r) {
    const dx = Math.max(r.left - a.right, a.left - r.right);
    const dy = Math.max(r.top - a.bottom, a.top - r.bottom);
    const gap = axis === 'x' ? dx : dy;
    const cross = axis === 'x' ? dy : dx;
    return {gapPx: round(Math.max(0, gap)), aligned: cross < 0, overlaps: dx < 0 && dy < 0};
  }
  const inside = separation(b);
  const outside = c === null ? null : separation(c);
  const comparable = outside !== null && inside.aligned && outside.aligned &&
    !inside.overlaps && !outside.overlaps;
  return {
    viewportPx: [document.documentElement.clientWidth, document.documentElement.clientHeight],
    axis, inside, outside, comparable,
    extraSeparationPx: comparable ? round(outside.gapPx - inside.gapPx) : null
  };
};
