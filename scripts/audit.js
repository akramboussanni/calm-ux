// calm-ux page audit. Paste into the browser's JavaScript tool (or DevTools) on
// the rendered screen. It returns a JSON report of things that can be counted:
// scrolling, type sizes, colours, contrast, corner radii, spacing, boxes,
// shadows, gradients, blur, emoji, targets.
// Numbers are evidence for the audit, not the verdict: read them next to a
// screenshot. Run it once per viewport you care about (desktop and phone).
(() => {
  const vw = innerWidth, vh = innerHeight, de = document.documentElement;
  const round = (n, s = 1) => Math.round(n / s) * s;
  const tally = (m, k, n = 1) => m.set(k, (m.get(k) || 0) + n);
  const top = (m, n = 12) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
  const label = (el) => {
    const id = el.id ? "#" + el.id : "";
    const cls = typeof el.className === "string" && el.className.trim()
      ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "";
    return el.tagName.toLowerCase() + id + cls;
  };
  const shown = (el, cs) => {
    if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) return null;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 ? r : null;
  };
  const inView = (r) => r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
  const rgb = (c) => (c.match(/[\d.]+/g) || []).map(Number);
  const clear = (c) => { const p = rgb(c); return p.length < 3 || (p.length > 3 && p[3] < 0.05); };
  const chroma = (c) => { const [r, g, b] = rgb(c); return Math.max(r, g, b) - Math.min(r, g, b); };
  const hueName = (c) => {
    const [r, g, b] = rgb(c); const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    if (mx - mn < 28) return null;
    let h = mx === r ? ((g - b) / (mx - mn)) % 6 : mx === g ? (b - r) / (mx - mn) + 2 : (r - g) / (mx - mn) + 4;
    h = (h * 60 + 360) % 360;
    return ["red", "orange", "yellow", "green", "teal", "blue", "purple", "pink"][
      h < 15 ? 0 : h < 45 ? 1 : h < 70 ? 2 : h < 165 ? 3 : h < 200 ? 4 : h < 260 ? 5 : h < 300 ? 6 : h < 345 ? 7 : 0];
  };

  const sizes = new Map(), weights = new Map(), faces = new Map(), textColours = new Map();
  const hues = new Map(), radii = new Map(), offGrid = new Map(), fills = new Map();
  const scrollers = [], small = [], tiny = [], longLines = [];
  let words = 0, wordsInView = 0, controlsInView = 0, boxes = 0, boxedInBoxed = 0, shadows = 0;
  let gradients = 0, gradientText = 0, blurs = 0, glows = 0, tripled = 0, emoji = 0, pureBW = 0;
  const lowContrast = [];
  const lum = (c) => { const [r, g, b] = rgb(c).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const ground = (el) => { // nearest solid background; null when it sits on an image or gradient
    for (let p = el; p; p = p.parentElement) {
      const c = getComputedStyle(p);
      if (c.backgroundImage !== "none") return null;
      if (!clear(c.backgroundColor) && (rgb(c.backgroundColor)[3] ?? 1) > 0.9) return c.backgroundColor;
    }
    return "rgb(255, 255, 255)";
  };
  const boxed = new Set();
  const CONTROL = "button,a[href],input:not([type=hidden]),select,textarea,summary,[role=button],[role=tab],[role=menuitem],[role=switch],[role=checkbox],[role=link]";

  for (const el of document.body.querySelectorAll("*")) {
    if (el.closest("svg") && el.tagName !== "svg") continue;
    const cs = getComputedStyle(el);
    const r = shown(el, cs);
    if (!r) continue;
    const seen = inView(r);

    // scrolling boxes
    const oy = cs.overflowY, ox = cs.overflowX;
    const sy = (oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight + 1;
    const sx = (ox === "auto" || ox === "scroll") && el.scrollWidth > el.clientWidth + 1;
    if (sy || sx) scrollers.push({ el, sy, sx });

    // text that belongs to this element directly
    let own = "";
    for (const n of el.childNodes) if (n.nodeType === 3) own += n.nodeValue;
    own = own.replace(/\s+/g, " ").trim();
    if (own) {
      const n = own.split(" ").length;
      const px = round(parseFloat(cs.fontSize), 0.5);
      words += n; if (seen) wordsInView += n;
      tally(sizes, px, n);
      tally(weights, cs.fontWeight, n);
      tally(faces, cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(), n);
      tally(textColours, cs.color, n);
      const h = hueName(cs.color); if (h) tally(hues, "text " + h, n);
      const bg = ground(el);
      if (bg) {
        const cr = ratio(cs.color, bg), big = px >= 24 || (px >= 18.5 && +cs.fontWeight >= 700);
        if (cr < (big ? 3 : 4.5) && lowContrast.length < 10 && !lowContrast.some((x) => x.startsWith(cr.toFixed(1) + ":1 " + label(el))))
          lowContrast.push(`${cr.toFixed(1)}:1 ${label(el)} "${own.slice(0, 24)}"`);
        if ((lum(cs.color) < 0.002 && lum(bg) > 0.98) || (lum(cs.color) > 0.98 && lum(bg) < 0.002)) pureBW += n;
      }
      emoji += (own.match(/\p{Extended_Pictographic}/gu) || []).length;
      if (px < 12 && tiny.length < 8) tiny.push(`${px}px ${label(el)} "${own.slice(0, 30)}"`);
      const ch = r.width / (parseFloat(cs.fontSize) * 0.5);
      if (own.length > 160 && ch > 95 && longLines.length < 5) longLines.push(`${Math.round(ch)}ch ${label(el)}`);
    }

    // surfaces: fills, enclosing borders, radii, shadows
    const hasFill = !clear(cs.backgroundColor);
    const bw = ["Top", "Right", "Bottom", "Left"].map((s) => parseFloat(cs[`border${s}Width`]) || 0);
    const enclosed = bw.every((w) => w > 0) && !clear(cs.borderTopColor) && r.width > 40 && r.height > 24;
    if (hasFill && chroma(cs.backgroundColor) >= 28) {
      tally(fills, cs.backgroundColor);
      const h = hueName(cs.backgroundColor); if (h) tally(hues, "fill " + h);
    }
    if (enclosed) {
      boxes++; boxed.add(el);
      for (let p = el.parentElement; p; p = p.parentElement) if (boxed.has(p)) { boxedInBoxed++; break; }
    }
    if (cs.boxShadow !== "none") {
      shadows++;
      const sc = cs.boxShadow.match(/rgba?\([^)]+\)/); // a coloured, wide shadow is a glow
      if (sc && chroma(sc[0]) >= 60 && /\d+px \d+px (\d+)px/.test(cs.boxShadow) && +RegExp.$1 >= 12) glows++;
    }
    if (/gradient\(/.test(cs.backgroundImage) && r.width > 40 && r.height > 20) {
      gradients++;
      if ((cs.webkitBackgroundClip || cs.backgroundClip) === "text") gradientText++;
    }
    if ((cs.backdropFilter && cs.backdropFilter !== "none") || (cs.webkitBackdropFilter && cs.webkitBackdropFilter !== "none")) blurs++;
    if (hasFill && enclosed && cs.boxShadow !== "none") tripled++;
    if ((hasFill || enclosed) && r.width > 20 && r.height > 16) {
      const rad = parseFloat(cs.borderTopLeftRadius) || 0;
      tally(radii, rad >= Math.min(r.width, r.height) / 2 - 1 && rad > 0 ? "full" : round(rad) + "px");
    }

    // spacing that is off a 4px grid
    for (const p of ["paddingTop", "paddingLeft", "rowGap", "columnGap", "marginTop"]) {
      const v = parseFloat(cs[p]);
      if (v > 2 && v % 4 !== 0) tally(offGrid, round(v, 0.5) + "px");
    }

    // controls
    if (el.matches(CONTROL) && seen) {
      controlsInView++;
      if ((r.width < 24 || r.height < 24) && small.length < 8)
        small.push(`${Math.round(r.width)}×${Math.round(r.height)} ${label(el)}`);
    }
  }

  // a scroller inside another scroller on the same axis
  const set = new Map(scrollers.map((s) => [s.el, s]));
  const nested = [];
  for (const s of scrollers) {
    for (let p = s.el.parentElement; p; p = p.parentElement) {
      const o = set.get(p);
      if (o && ((o.sy && s.sy) || (o.sx && s.sx))) { nested.push(`${label(s.el)} inside ${label(p)}`); break; }
    }
  }

  // filled buttons in view: more than one strong fill competes for "what next"
  const strong = [];
  for (const b of document.querySelectorAll("button,[role=button],a[href],input[type=submit]")) {
    const cs = getComputedStyle(b), r = shown(b, cs);
    if (!r || !inView(r) || r.width <= 40) continue;
    const grad = /gradient\(/.test(cs.backgroundImage);
    if (grad || (!clear(cs.backgroundColor) && chroma(cs.backgroundColor) >= 60))
      strong.push((b.innerText || b.value || b.getAttribute("aria-label") || "").trim().slice(0, 24) || label(b));
  }

  const pageScrollsY = de.scrollHeight > vh + 1, pageScrollsX = de.scrollWidth > vw + 1;
  const sizeList = top(sizes, 20).map(([px, n]) => ({ px, words: n })).sort((a, b) => a.px - b.px);
  const flags = [];
  const flag = (when, text) => when && flags.push(text);
  flag(pageScrollsX, "page scrolls sideways");
  flag(pageScrollsY, `page is ${(de.scrollHeight / vh).toFixed(1)} screens tall (fine for reading or browsing; on a working screen, check nothing needed scrolls out of reach)`);
  flag(nested.length, `${nested.length} scroll box(es) inside another on the same axis`);
  flag(sizeList.length > 6, `${sizeList.length} font sizes in use; a ladder is 4 to 6`);
  flag(sizeList.length < 3 && words > 60, `only ${sizeList.length} font size(s): nothing tells a title from a detail`);
  flag(sizeList.length && sizeList[sizeList.length - 1].px / sizeList[0].px < 1.5 && words > 60, "largest text is under 1.5× the smallest: flat hierarchy");
  flag(weights.size > 3, `${weights.size} font weights; two or three is enough`);
  flag(faces.size > 2, `${faces.size} font families`);
  flag(tiny.length, "text under 12px");
  flag(radii.size > 4, `${radii.size} different corner radii`);
  flag(new Set([...hues.keys()].map((k) => k.split(" ")[1])).size > 4, "more than 4 hues carry colour");
  flag(textColours.size > 6, `${textColours.size} text colours`);
  flag(strong.length > 1, `${strong.length} strongly filled buttons in view; one should lead`);
  flag(controlsInView > 30, `${controlsInView} controls in one view`);
  flag(wordsInView > 350, `${wordsInView} words in one view`);
  flag(boxedInBoxed > 3, `${boxedInBoxed} bordered boxes sit inside other bordered boxes`);
  flag(offGrid.size > 4, `${offGrid.size} spacing values off the 4px grid`);
  flag(small.length, "controls smaller than 24px");
  flag(longLines.length, "paragraph lines wider than ~95 characters");
  flag(lowContrast.length, `${lowContrast.length}${lowContrast.length === 10 ? "+" : ""} text colours under the contrast floor`);
  flag(gradients > 2, `${gradients} gradient backgrounds`);
  flag(gradientText, "gradient-filled text");
  flag(blurs > 1, `${blurs} blurred glass surfaces`);
  flag(glows, `${glows} coloured glow shadows`);
  flag(tripled > 2, `${tripled} elements have a fill, a border and a shadow at once`);
  flag(shadows > 8, `${shadows} shadows; keep them for things that float`);
  flag(boxes > 25, `${boxes} outlined boxes`);
  flag(emoji > 2, `${emoji} emoji used in the interface`);
  flag(pureBW > 40, "pure black on pure white (or the reverse) for body text");
  flag([...fills.keys()].filter((c) => chroma(c) >= 120).length > 2, "more than two strongly saturated fill colours");

  return JSON.stringify({
    viewport: `${vw}×${vh}`,
    flags,
    scroll: {
      pageScrollsY, pageScrollsX, screensTall: +(de.scrollHeight / vh).toFixed(1),
      scrollBoxes: scrollers.map((s) => `${label(s.el)} ${s.sy ? "↕" : ""}${s.sx ? "↔" : ""}`).slice(0, 12),
      nested,
    },
    type: { sizes: sizeList, weights: top(weights), families: top(faces, 4), under12px: tiny, longLines },
    colour: { hues: top(hues), textColours: top(textColours, 8), strongFills: top(fills, 8) },
    shape: { radii: top(radii), borderedBoxes: boxes, boxedInBoxed, shadows, fillBorderShadow: tripled },
    look: { lowContrast, gradients, gradientText, blurredSurfaces: blurs, glows, emoji },
    spacing: { offGrid: top(offGrid, 10) },
    load: { words, wordsInView, controlsInView, filledButtonsInView: strong.length, filledButtonLabels: [...new Set(strong)].slice(0, 10),smallControls: small },
  }, null, 1);
})()
