// Reads a page that stands still (see snapshot.mjs) and describes it as a tree of layers the
// Figma plugin in /figma-plugin can build: frames, text, vectors and photos, with their size,
// position, colors, corners, shadows and, where the boxes line up, auto layout.
import sharp from 'sharp';

// Runs in the page. Everything it needs has to live inside this one function.
function readLayers() {
  const round = (n) => Math.round(n * 100) / 100;

  // --- colors, gradients, shadows ------------------------------------------------------------
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const color = (css) => {
    const m = css.match(/^rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)$/);
    if (m) return [m[1] / 255, m[2] / 255, m[3] / 255, m[4] === undefined ? 1 : Number(m[4])].map((n) => round(n * 100) / 100);
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = css;
    ctx.fillRect(0, 0, 1, 1);
    return [...ctx.getImageData(0, 0, 1, 1).data].map((n) => round((n / 255) * 100) / 100);
  };
  // split on commas that are not inside brackets
  const split = (css) => css.split(/,\s*(?![^()]*\))/);
  const splitDeep = (css) => {
    const parts = [];
    let depth = 0;
    let from = 0;
    for (let i = 0; i < css.length; i += 1) {
      if (css[i] === '(') depth += 1;
      else if (css[i] === ')') depth -= 1;
      else if (css[i] === ',' && depth === 0) {
        parts.push(css.slice(from, i).trim());
        from = i + 1;
      }
    }
    return [...parts, css.slice(from).trim()];
  };
  const COLOR = /(?:rgba?|color|oklab|oklch|lab|lch|hsla?)\([^()]*\)|transparent/;

  const gradient = (css, w, h) => {
    const m = css.match(/^(linear|radial)-gradient\(([\s\S]*)\)$/);
    if (!m) return null;
    const parts = split(m[2]);
    let angle = 180;
    if (!COLOR.test(parts[0])) {
      const head = parts.shift();
      const deg = head.match(/(-?[\d.]+)deg/);
      const sides = { 'to top': 0, 'to right': 90, 'to bottom': 180, 'to left': 270 };
      if (deg) angle = Number(deg[1]);
      else if (head in sides) angle = sides[head];
    }
    const length = m[1] === 'linear' ? Math.abs(w * Math.sin((angle * Math.PI) / 180)) + Math.abs(h * Math.cos((angle * Math.PI) / 180)) : Math.max(w, h) / 2;
    const stops = parts.map((part) => {
      const css = part.match(COLOR)?.[0];
      const at = part.replace(css ?? '', '').match(/(-?[\d.]+)(%|px)/);
      return { color: css && color(css), at: at ? (at[2] === '%' ? at[1] / 100 : at[1] / length) : null };
    });
    if (stops.length < 2 || stops.some((s) => !s.color)) return null;
    stops[0].at ??= 0;
    stops.at(-1).at ??= 1;
    stops.forEach((s, i) => {
      if (s.at !== null) return;
      const next = stops.findIndex((t, j) => j > i && t.at !== null);
      s.at = stops[i - 1].at + (stops[next].at - stops[i - 1].at) / (next - i + 1);
    });
    return { type: m[1], angle, stops: stops.map((s) => ({ color: s.color, at: Math.min(1, Math.max(0, round(s.at))) })) };
  };

  const shadows = (css) =>
    css === 'none'
      ? []
      : splitDeep(css).flatMap((part) => {
          const c = part.match(COLOR);
          const [x, y, blur, spread] = part.replace(c[0], '').match(/-?[\d.]+px/g).map(parseFloat);
          const rgba = color(c[0]);
          return rgba[3] ? [{ inset: part.includes('inset'), x, y, blur, spread, color: rgba }] : [];
        });

  // --- pseudo elements become real ones, so they can be measured like the rest -----------------
  for (const el of document.querySelectorAll('body, body *')) {
    if (el.closest('svg')) continue;
    for (const which of ['::before', '::after']) {
      const s = getComputedStyle(el, which);
      if (s.content === 'none' || s.content === 'normal' || s.display === 'none') continue;
      const twin = document.createElement('span');
      twin.dataset.layer = which.slice(2);
      const text = s.content.match(/^"([\s\S]*)"$/)?.[1];
      if (text) twin.textContent = text;
      const copy = [...s].map((p) => `${p}:${s.getPropertyValue(p)}`).join(';');
      twin.dataset.style = copy;
      twin.dataset.where = which;
      el.append(twin);
    }
  }
  const off = document.createElement('style');
  off.textContent = '*::before, *::after { content: none !important }';
  document.head.append(off);
  for (const twin of document.querySelectorAll('[data-where]')) {
    twin.style.cssText = twin.dataset.style;
    if (twin.dataset.where === '::before') twin.parentElement.prepend(twin);
  }

  // --- turned elements are measured straight, and turned again in Figma -------------------------
  const turned = new Map();
  for (const el of document.querySelectorAll('body *')) {
    if (el.closest('svg') && el.tagName !== 'svg') continue;
    const s = getComputedStyle(el);
    const m = new DOMMatrix(s.transform === 'none' ? undefined : s.transform);
    const angle = (Math.atan2(m.b, m.a) * 180) / Math.PI + (parseFloat(s.rotate) || 0);
    if (Math.abs(angle) < 0.05) continue;
    const before = el.getBoundingClientRect();
    el.style.setProperty('transform', 'none', 'important');
    el.style.setProperty('rotate', 'none', 'important');
    const after = el.getBoundingClientRect();
    turned.set(el, {
      angle: round(angle),
      dx: before.x + before.width / 2 - after.x - after.width / 2,
      dy: before.y + before.height / 2 - after.y - after.height / 2,
    });
  }

  // --- text --------------------------------------------------------------------------------------
  const TRANSFORM = { uppercase: (t) => t.toUpperCase(), lowercase: (t) => t.toLowerCase() };
  const textStyle = (el) => {
    const s = getComputedStyle(el);
    const size = parseFloat(s.fontSize);
    return {
      family: split(s.fontFamily)[0].replace(/"/g, ''),
      size: round(size),
      weight: Number(s.fontWeight),
      italic: s.fontStyle === 'italic',
      spacing: round(parseFloat(s.letterSpacing) || 0),
      underline: s.textDecorationLine.includes('underline'),
      color: color(s.color),
    };
  };
  // the text of these nodes as runs of one style, with white space collapsed as on the page
  const runs = (nodes) => {
    const out = [];
    const visit = (node) => {
      if (node.nodeType === 3) {
        const s = getComputedStyle(node.parentElement);
        let text = s.whiteSpace.startsWith('pre') ? node.data : node.data.replace(/\s+/g, ' ');
        text = (TRANSFORM[s.textTransform] ?? ((t) => t))(text);
        const last = out.at(-1)?.text;
        if (!last || /[\s]$/.test(last)) text = text.replace(/^ /, '');
        if (text) out.push({ text, ...textStyle(node.parentElement) });
      } else if (node.tagName === 'BR') {
        if (out.length) {
          out.at(-1).text = out.at(-1).text.replace(/ $/, '');
          out.push({ ...out.at(-1), text: '\n' });
        }
      } else node.childNodes.forEach(visit);
    };
    nodes.forEach(visit);
    if (out.length) out.at(-1).text = out.at(-1).text.trimEnd();
    return out.filter((r) => r.text);
  };
  const textLayer = (nodes, host, box) => {
    const parts = runs(nodes);
    if (!parts.length) return null;
    const range = document.createRange();
    range.setStartBefore(nodes[0]);
    range.setEndAfter(nodes.at(-1));
    const ink = range.getBoundingClientRect();
    if (ink.width < 1) return null;
    const s = getComputedStyle(host);
    const lineHeight = parseFloat(s.lineHeight) || parseFloat(s.fontSize) * 1.2;
    // one line for every group of words that sits clearly lower than the one before
    const bottoms = [...range.getClientRects()].filter((q) => q.width > 0.5).map((q) => q.bottom).sort((a, b) => a - b);
    const lines = bottoms.filter((b, i) => i === 0 || b - bottoms[i - 1] > lineHeight * 0.5).length || 1;
    const single = lines === 1 && !parts.some((r) => r.text === '\n');
    const align = { center: 'CENTER', right: 'RIGHT', end: 'RIGHT' }[s.textAlign] ?? 'LEFT';
    const area = single || !box ? ink : box;
    const height = lines * lineHeight;
    return {
      type: 'text',
      name: parts.map((r) => r.text).join('').replace(/\s+/g, ' ').slice(0, 40),
      x: area.x,
      y: ink.y + (ink.height - height) / 2,
      w: area.width,
      h: height,
      single,
      align,
      lineHeight: round(lineHeight),
      runs: parts,
    };
  };

  // --- boxes ---------------------------------------------------------------------------------------
  const svgLayer = (svg, box) => {
    const copy = svg.cloneNode(true);
    const from = [svg, ...svg.querySelectorAll('*')];
    [copy, ...copy.querySelectorAll('*')].forEach((el, i) => {
      const s = getComputedStyle(from[i]);
      for (const p of ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'fill-opacity', 'stroke-opacity', 'stroke-dasharray']) {
        const v = s.getPropertyValue(p);
        if (v && v !== 'none') el.setAttribute(p, v.replace(/^"|"$/g, '').replace('px', ''));
        else if (p === 'fill' || p === 'stroke') el.setAttribute(p, 'none');
      }
      el.removeAttribute('class');
      el.removeAttribute('style');
    });
    copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    copy.setAttribute('width', box.width);
    copy.setAttribute('height', box.height);
    return { type: 'svg', name: 'Icon', svg: copy.outerHTML };
  };

  const photos = [];
  const photo = (src, box, fit, position) => {
    photos.push({ src, w: Math.round(box.width), h: Math.round(box.height), fit, position });
    return photos.length - 1;
  };

  const INLINE = new Set(['inline', 'contents']);
  const plain = (s) =>
    color(s.backgroundColor)[3] === 0 && s.backgroundImage === 'none' && parseFloat(s.borderTopWidth) + parseFloat(s.borderBottomWidth) === 0 && s.boxShadow === 'none';
  // only words, and inline tags around words
  const isText = (node) => {
    if (node.nodeType === 3 || node.tagName === 'BR') return true;
    if (node.nodeType !== 1 || node.closest('svg') || node.tagName === 'IMG' || turned.has(node)) return false;
    const s = getComputedStyle(node);
    return INLINE.has(s.display) && s.position === 'static' && plain(s) && [...node.childNodes].every((n) => n.nodeType === 8 || isText(n));
  };
  const nameOf = (el) => {
    if (el.dataset.name) return el.dataset.name;
    if (el.dataset.layer) return `Decoration ${el.dataset.layer}`;
    const cls = typeof el.className === 'string' ? el.className.split(/\s+/)[0] : '';
    return cls || el.getAttribute('aria-label') || el.tagName.toLowerCase();
  };

  const read = (el, clip) => {
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) < 0.01) return [];
    if (s.display === 'contents') return [...el.children].flatMap((child) => read(child, clip));
    const box = el.getBoundingClientRect();
    const turn = turned.get(el);
    const clips = s.overflowX !== 'visible' || s.overflowY !== 'visible';
    if ((box.width <= 1 || box.height <= 1) && (clips || !el.childNodes.length)) return [];
    // off the edge of a slider: not on the page
    if (box.right <= clip.left || box.left >= clip.right || box.bottom <= clip.top || box.top >= clip.bottom) {
      if (box.width && box.height) return [];
    }

    const layer = { type: 'frame', name: nameOf(el), x: box.x + (turn?.dx ?? 0), y: box.y + (turn?.dy ?? 0), w: box.width, h: box.height };
    if (turn) layer.angle = turn.angle;
    if (Number(s.opacity) < 1) layer.opacity = Number(s.opacity);
    if (s.position === 'absolute' || s.position === 'fixed') layer.absolute = true;
    layer.z = s.position === 'static' && s.zIndex === 'auto' ? 0 : Number(s.zIndex) || 0;
    if (el.tagName === 'svg') return [{ ...layer, ...svgLayer(el, box) }];

    // paint, from the back to the front
    const fills = [];
    const bg = color(s.backgroundColor);
    if (bg[3]) fills.push({ type: 'solid', color: bg });
    if (s.backgroundImage !== 'none') {
      for (const image of splitDeep(s.backgroundImage).reverse()) {
        const url = image.match(/^url\("(data:image[^"]+)"\)$/);
        const paint = url ? { type: 'photo', photo: photo(url[1], box, s.backgroundSize === 'contain' ? 'contain' : 'cover', s.backgroundPosition) } : gradient(image, box.width, box.height);
        if (paint) fills.push(paint);
      }
    }
    if (el.tagName === 'IMG') fills.push({ type: 'photo', photo: photo(el.src, box, s.objectFit, s.objectPosition) });
    if (fills.length) layer.fills = fills;

    const sides = ['Top', 'Right', 'Bottom', 'Left'].map((side) => (s[`border${side}Style`] === 'none' ? 0 : parseFloat(s[`border${side}Width`])));
    const visible = ['Top', 'Right', 'Bottom', 'Left'].findIndex((side, i) => sides[i] && color(s[`border${side}Color`])[3]);
    if (visible >= 0) layer.stroke = { widths: sides, color: color(s[`border${['Top', 'Right', 'Bottom', 'Left'][visible]}Color`]) };

    const radius = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map((corner) => {
      const v = s[`border${corner}Radius`];
      const n = parseFloat(v) || 0;
      return round(Math.min(v.includes('%') ? (n / 100) * Math.min(box.width, box.height) : n, Math.min(box.width, box.height) / 2));
    });
    if (radius.some(Boolean)) layer.radius = radius;
    const shadow = shadows(s.boxShadow);
    if (shadow.length) layer.shadows = shadow;
    const blur = (css) => parseFloat(css?.match(/blur\(([\d.]+)px\)/)?.[1] ?? 0);
    if (blur(s.backdropFilter)) layer.backdrop = blur(s.backdropFilter);
    if (blur(s.filter)) layer.blur = blur(s.filter);
    if (clips) layer.clip = true;

    const inner = clips
      ? { left: Math.max(clip.left, box.left), right: Math.min(clip.right, box.right), top: Math.max(clip.top, box.top), bottom: Math.min(clip.bottom, box.bottom) }
      : clip;
    const nodes = [...el.childNodes].filter((n) => (n.nodeType === 3 ? n.data.trim() : n.nodeType === 1));
    const children = [];
    if (nodes.length && nodes.every(isText)) {
      const pad = (side) => parseFloat(s[`padding${side}`]) + (parseFloat(s[`border${side}Width`]) || 0);
      const area = new DOMRect(box.x + pad('Left'), box.y + pad('Top'), box.width - pad('Left') - pad('Right'), box.height - pad('Top') - pad('Bottom'));
      // a flex or grid box places its words itself; elsewhere they fill the width
      const text = textLayer(nodes, el, /^(block|list-item|flow-root|table-cell|-webkit-box)$/.test(s.display) ? area : null);
      if (text && s.webkitLineClamp !== 'none') text.maxLines = Number(s.webkitLineClamp);
      if (text) children.push(text);
    } else {
      // words next to an icon: each stretch of words is a layer of its own
      let words = [];
      const flush = () => {
        const text = words.some((n) => n.nodeType === 3 || n.textContent.trim()) && textLayer(words, el, null);
        if (text) children.push(text);
        words = [];
      };
      for (const node of nodes) {
        if (isText(node) && !['flex', 'inline-flex', 'grid', 'inline-grid'].includes(s.display)) words.push(node);
        else {
          flush();
          if (node.nodeType === 3) {
            const text = textLayer([node], el, null);
            if (text) children.push(text);
          } else children.push(...read(node, inner));
        }
      }
      flush();
    }
    // what is written in a field is not in the page's text either
    const written = /^(INPUT|TEXTAREA)$/.test(el.tagName) && (el.value || el.placeholder);
    if (written) {
      const style = { ...textStyle(el), ...(el.value ? {} : { color: color(getComputedStyle(el, '::placeholder').color) }) };
      const lineHeight = parseFloat(s.lineHeight) || style.size * 1.4;
      children.push({
        type: 'text', name: 'Field text', single: true, align: 'LEFT', lineHeight: round(lineHeight),
        x: box.x + parseFloat(s.paddingLeft), y: box.y + (box.height - lineHeight) / 2, w: box.width / 2, h: lineHeight,
        runs: [{ text: written, ...style }],
      });
    }
    // the bullet or number of a list item is not in the page's text
    if (s.display === 'list-item' && s.listStyleType !== 'none') {
      const style = textStyle(el);
      const mark = s.listStyleType === 'decimal' ? `${[...el.parentElement.children].indexOf(el) + 1}.` : '•';
      const lineHeight = parseFloat(s.lineHeight) || style.size * 1.2;
      children.push({
        type: 'text', name: 'Bullet', absolute: true, single: true, align: 'LEFT', lineHeight: round(lineHeight),
        x: box.x - style.size * 0.45 * mark.length - 8, y: box.y + parseFloat(s.paddingTop), w: style.size * 0.45 * mark.length, h: lineHeight,
        runs: [{ text: mark, ...style }],
      });
    }
    layer.children = children.map((c, i) => [c, i]).sort(([a, i], [b, j]) => (a.z ?? 0) - (b.z ?? 0) || i - j).map(([c]) => c);

    const painted = layer.fills || layer.stroke || layer.shadows || layer.backdrop || layer.blur || layer.clip || layer.opacity || layer.angle;
    if (!painted && !layer.children.length) return [];
    // a wrapper nobody sees, around a single thing: leave it out
    if (!painted && layer.children.length === 1) {
      const [only] = layer.children;
      only.z = only.z || layer.z;
      if (layer.absolute) only.absolute = true;
      if (only.type !== 'text') only.name = /^(div|span|a|li|ul|img)$/.test(only.name) ? layer.name : only.name;
      return [only];
    }
    return [layer];
  };

  // positions are kept relative to the parent; a tidy row or column becomes auto layout
  const near = (a, b) => Math.abs(a - b) <= 1;
  const arrange = (layer) => {
    const kids = layer.children;
    if (!kids?.length) return;
    kids.forEach(arrange);
    for (const kid of kids) {
      kid.x = round(kid.x - layer.x);
      kid.y = round(kid.y - layer.y);
      kid.w = round(kid.w);
      kid.h = round(kid.h);
      if (!kid.z) delete kid.z;
    }
    const flow = kids.filter((k) => !k.absolute && !k.angle);
    if (!flow.length || flow.length + kids.filter((k) => k.absolute).length !== kids.length) return;
    for (const [mode, pos, size, cross, breadth, W, H] of [
      ['column', 'y', 'h', 'x', 'w', layer.h, layer.w],
      ['row', 'x', 'w', 'y', 'h', layer.w, layer.h],
    ]) {
      const gaps = flow.slice(1).map((k, i) => k[pos] - flow[i][pos] - flow[i][size]);
      if (gaps.some((g) => g < -0.5 || !near(g, gaps[0]))) continue;
      const first = flow[0][pos];
      const last = flow.at(-1);
      const end = W - last[pos] - last[size];
      const starts = flow.map((k) => k[cross]);
      const ends = flow.map((k) => H - k[cross] - k[breadth]);
      let align = null;
      if (starts.every((v) => near(v, starts[0]))) align = 'start';
      else if (ends.every((v) => near(v, ends[0]))) align = 'end';
      else if (flow.every((k, i) => near(starts[i], ends[i]))) align = 'center';
      const before = Math.min(...starts);
      const after = Math.min(...ends);
      if (!align || first < 0 || end < -0.5 || before < 0 || after < -0.5) continue;
      const zero = (n) => Math.max(0, round(n));
      layer.layout = {
        mode,
        gap: zero(gaps[0] ?? 0),
        align,
        padding: mode === 'column' ? [first, after, end, before].map(zero) : [before, end, after, first].map(zero),
      };
      return;
    }
  };

  const root = document.documentElement;
  const size = { w: root.scrollWidth, h: root.scrollHeight };
  const page = {
    type: 'frame',
    name: document.title,
    x: 0,
    y: 0,
    ...size,
    clip: true,
    fills: [{ type: 'solid', color: color(getComputedStyle(document.body).backgroundColor) }],
    children: [...document.body.children].flatMap((el) => read(el, { left: 0, top: 0, right: size.w, bottom: size.h })),
  };
  page.children = page.children.map((c, i) => [c, i]).sort(([a, i], [b, j]) => (a.z ?? 0) - (b.z ?? 0) || i - j).map(([c]) => c);
  arrange(page);
  delete page.layout;

  const tokens = {};
  const styles = getComputedStyle(root);
  for (const sheet of document.styleSheets)
    for (const rule of sheet.cssRules)
      if (rule.selectorText === ':root')
        for (const p of rule.style) {
          const value = styles.getPropertyValue(p).trim();
          if (p.startsWith('--') && /^(#|rgb)/.test(value)) tokens[p.slice(2)] = color(value);
        }
  return { page, photos, tokens };
}

// Figma plugins read PNG and JPEG only: every photo is cut to what shows in its box, at twice
// the size, and the same cut is stored once.
async function encode(photos) {
  const done = new Map();
  const index = [];
  const files = [];
  for (const { src, w, h, fit, position } of photos) {
    const key = [src, w, h, fit, position].join('|');
    if (!done.has(key)) {
      const input = sharp(Buffer.from(src.slice(src.indexOf(',') + 1), src.includes(';base64,') ? 'base64' : 'utf8'));
      const meta = await input.metadata();
      let picture = input;
      if (fit !== 'contain' && w && h) {
        const scale = Math.min(meta.width / w, meta.height / h);
        const width = Math.min(meta.width, Math.max(1, Math.round(w * scale)));
        const height = Math.min(meta.height, Math.max(1, Math.round(h * scale)));
        const [px = 50, py = 50] = (position ?? '').split(' ').map((v) => (v.endsWith('%') ? parseFloat(v) : 50));
        picture = picture.extract({
          left: Math.round(((meta.width - width) * px) / 100),
          top: Math.round(((meta.height - height) * py) / 100),
          width,
          height,
        });
      }
      picture = picture.resize({ width: Math.min(4096, Math.max(1, w * 2)), withoutEnlargement: true });
      const bytes = await (meta.hasAlpha ? picture.png() : picture.jpeg({ quality: 82 })).toBuffer();
      done.set(key, files.push(bytes.toString('base64')) - 1);
    }
    index.push(done.get(key));
  }
  return { index, files };
}

/** The layers of an open Playwright page. This changes the page: close it afterwards. */
export async function layersOf(page, theme) {
  const { page: frame, photos, tokens } = await page.evaluate(readLayers);
  const { index, files } = await encode(photos);
  const link = (layer) => {
    for (const fill of layer.fills ?? []) if (fill.type === 'photo') fill.photo = index[fill.photo];
    layer.children?.forEach(link);
  };
  link(frame);
  return { format: 'site-layers', version: 1, theme, tokens, photos: files, page: frame };
}
