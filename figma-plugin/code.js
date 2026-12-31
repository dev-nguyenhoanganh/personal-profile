// Runs inside Figma. Two jobs:
//   Import: builds layers from a .layers.json file (client/scripts/figma/snapshot.mjs).
//   Export: describes the selected frames as .design.json plus a .png, to code from.
// Plain JavaScript on purpose: Figma loads this file as it is, with nothing to build.

figma.showUI(__html__, { width: 340, height: 420, themeColors: true });

/** @typedef {[number, number, number, number]} Rgba */

/* ---------------------------------------------------------------------------- shared */

const WEIGHTS = [
  [250, 'ExtraLight'],
  [350, 'Light'],
  [450, 'Regular'],
  [550, 'Medium'],
  [650, 'SemiBold'],
  [750, 'Bold'],
  [850, 'ExtraBold'],
  [1000, 'Black'],
];

const COLLECTIONS = { light: 'Color (Light)', dark: 'Color (Dark)' };

const rgb = (/** @type {Rgba} */ c) => ({ r: c[0], g: c[1], b: c[2] });
const rgba = (/** @type {Rgba} */ c) => ({ r: c[0], g: c[1], b: c[2], a: c[3] });
const same = (/** @type {Rgba} */ a, /** @type {Rgba} */ b) => a.every((n, i) => Math.abs(n - b[i]) < 0.012);

/* ---------------------------------------------------------------------------- import */

/** The site's CSS colors as variables: `--ink` is the variable whose code syntax is var(--ink). */
async function siteColors(tokens, theme) {
  const name = COLLECTIONS[theme] || `Color (${theme})`;
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  let collection = collections.find((c) => c.name === name);
  if (!collection) collection = figma.variables.createVariableCollection(name);
  const mode = collection.modes[0].modeId;
  const known = new Map();
  for (const id of collection.variableIds) {
    const variable = await figma.variables.getVariableByIdAsync(id);
    if (variable && variable.codeSyntax.WEB) known.set(variable.codeSyntax.WEB, variable);
  }
  const colors = [];
  for (const token of Object.keys(tokens)) {
    const css = `var(--${token})`;
    let variable = known.get(css);
    if (!variable) {
      variable = figma.variables.createVariable(token, collection, 'COLOR');
      variable.setVariableCodeSyntax('WEB', css);
    }
    // the code is the source of truth for a token that is already there, too
    variable.setValueForMode(mode, rgba(tokens[token]));
    colors.push({ variable, value: tokens[token] });
  }
  return colors;
}

/** Loads the closest style of each font the file uses. Falls back to a similar font when a family is missing. */
function fontLoader(available, missing) {
  const styles = new Map();
  for (const { fontName } of available) {
    if (!styles.has(fontName.family)) styles.set(fontName.family, new Set());
    styles.get(fontName.family).add(fontName.style);
  }
  const loaded = new Map();
  return async (run) => {
    const key = [run.family, run.weight, run.italic].join('|');
    if (!loaded.has(key)) {
      // the site asks for the device's own monospace font, which Figma does not have
      const stand = /mono/i.test(run.family) && styles.has('Roboto Mono') ? 'Roboto Mono' : 'Inter';
      const family = styles.has(run.family) ? run.family : stand;
      if (family === 'Inter' && run.family !== 'Inter') missing.add(run.family);
      const has = styles.get(family) || new Set();
      const weight = WEIGHTS.find(([max]) => run.weight < max) || WEIGHTS[WEIGHTS.length - 1];
      const spaced = String(weight[1]).replace(/([a-z])([A-Z])/, '$1 $2');
      const wanted = run.italic
        ? [`${weight[1]} Italic`, `${spaced} Italic`, 'Italic', String(weight[1]), spaced, 'Regular']
        : [String(weight[1]), spaced, 'Regular'];
      const style = wanted.map((s) => (s === 'Regular Italic' ? 'Italic' : s)).find((s) => has.has(s)) || [...has][0] || 'Regular';
      await figma.loadFontAsync({ family, style });
      loaded.set(key, { family, style });
    }
    return loaded.get(key);
  };
}

async function build(file) {
  const missing = new Set();
  const colors = await siteColors(file.tokens, file.theme);
  const fontOf = fontLoader(await figma.listAvailableFontsAsync(), missing);
  const photos = file.photos.map((data) => figma.createImage(figma.base64Decode(data)).hash);
  let count = 0;

  /** @returns {SolidPaint} */
  const solid = (color, scope) => {
    const token = colors.find((c) => same(c.value, color) && fits(c.variable, scope));
    // a variable brings its own transparency
    const paint = /** @type {SolidPaint} */ ({ type: 'SOLID', color: rgb(color), opacity: token ? 1 : color[3] });
    return token ? figma.variables.setBoundVariableForPaint(paint, 'color', token.variable) : paint;
  };
  // a variable limited to text must not end up on a box, and the other way round
  const fits = (variable, scope) => variable.scopes.includes('ALL_SCOPES') || variable.scopes.includes(scope);

  /** @returns {Paint} */
  const paintOf = (fill) => {
    if (fill.type === 'solid') return solid(fill.color, 'FRAME_FILL');
    if (fill.type === 'photo') return { type: 'IMAGE', scaleMode: 'FILL', imageHash: photos[fill.photo] };
    const stops = fill.stops.map((s) => ({ position: s.at, color: rgba(s.color) }));
    if (fill.type === 'radial') return { type: 'GRADIENT_RADIAL', gradientStops: stops, gradientTransform: [[1, 0, 0], [0, 1, 0]] };
    // CSS: 0deg points up and turns clockwise. Figma: the gradient runs left to right, then is turned.
    const a = ((fill.angle - 90) * Math.PI) / 180;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    return {
      type: 'GRADIENT_LINEAR',
      gradientStops: stops,
      gradientTransform: [
        [cos, sin, 0.5 - 0.5 * cos - 0.5 * sin],
        [-sin, cos, 0.5 + 0.5 * sin - 0.5 * cos],
      ],
    };
  };

  const place = (node, layer) => {
    if (!layer.angle) {
      node.x = layer.x;
      node.y = layer.y;
      return;
    }
    // CSS turns around the middle of the box, Figma around its top left corner
    const a = (layer.angle * Math.PI) / 180;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const w = layer.w / 2;
    const h = layer.h / 2;
    node.relativeTransform = [
      [cos, -sin, layer.x + w - cos * w + sin * h],
      [sin, cos, layer.y + h - sin * w - cos * h],
    ];
  };

  const text = async (layer) => {
    const node = figma.createText();
    const fonts = [];
    for (const run of layer.runs) fonts.push(await fontOf(run));
    node.fontName = fonts[0];
    node.characters = layer.runs.map((r) => r.text).join('');
    let at = 0;
    layer.runs.forEach((run, i) => {
      const end = at + run.text.length;
      node.setRangeFontName(at, end, fonts[i]);
      node.setRangeFontSize(at, end, run.size);
      node.setRangeFills(at, end, [solid(run.color, 'TEXT_FILL')]);
      if (run.spacing) node.setRangeLetterSpacing(at, end, { unit: 'PIXELS', value: run.spacing });
      if (run.underline) node.setRangeTextDecoration(at, end, 'UNDERLINE');
      at = end;
    });
    node.lineHeight = { unit: 'PIXELS', value: layer.lineHeight };
    node.textAlignHorizontal = layer.align;
    if (layer.single) node.textAutoResize = 'WIDTH_AND_HEIGHT';
    else {
      // half a pixel of room, so a line that just fits in the browser does not wrap here
      node.resize(layer.w + 0.5, Math.max(1, layer.h));
      node.textAutoResize = 'HEIGHT';
      if (layer.maxLines) {
        node.textTruncation = 'ENDING';
        node.maxLines = layer.maxLines;
      }
    }
    return node;
  };

  const make = async (layer, parent) => {
    count += 1;
    /** @type {FrameNode | TextNode} */
    let node;
    if (layer.type === 'text') node = await text(layer);
    else if (layer.type === 'svg') {
      node = figma.createNodeFromSvg(layer.svg);
    } else {
      node = figma.createFrame();
      node.fills = (layer.fills || []).map(paintOf);
      node.clipsContent = Boolean(layer.clip);
      node.resize(Math.max(0.01, layer.w), Math.max(0.01, layer.h));
      if (layer.radius) {
        [node.topLeftRadius, node.topRightRadius, node.bottomRightRadius, node.bottomLeftRadius] = layer.radius;
      }
      if (layer.stroke) {
        node.strokes = [solid(layer.stroke.color, 'STROKE_COLOR')];
        node.strokeAlign = 'INSIDE';
        [node.strokeTopWeight, node.strokeRightWeight, node.strokeBottomWeight, node.strokeLeftWeight] = layer.stroke.widths;
      }
      /** @type {Effect[]} */
      const effects = (layer.shadows || []).map((s) => ({
        type: s.inset ? 'INNER_SHADOW' : 'DROP_SHADOW',
        color: rgba(s.color),
        offset: { x: s.x, y: s.y },
        radius: s.blur,
        spread: s.spread,
        visible: true,
        blendMode: 'NORMAL',
      }));
      if (layer.backdrop) effects.push({ type: 'BACKGROUND_BLUR', blurType: 'NORMAL', radius: layer.backdrop, visible: true });
      if (layer.blur) effects.push({ type: 'LAYER_BLUR', blurType: 'NORMAL', radius: layer.blur, visible: true });
      // CSS paints the first shadow on top, Figma the last
      node.effects = effects.reverse();
    }
    node.name = layer.name;
    if (layer.opacity) node.opacity = layer.opacity;
    parent.appendChild(node);
    place(node, layer);
    if (layer.type === 'frame') await fill(/** @type {FrameNode} */ (node), layer);
    return node;
  };

  const fill = async (frame, layer) => {
    const kids = [];
    for (const child of layer.children || []) kids.push([await make(child, frame), child]);
    const { layout } = layer;
    if (!layout) return;
    frame.layoutMode = layout.mode === 'row' ? 'HORIZONTAL' : 'VERTICAL';
    // the width stays, the height follows the content
    frame.layoutSizingHorizontal = 'FIXED';
    frame.layoutSizingVertical = 'HUG';
    frame.itemSpacing = layout.gap;
    [frame.paddingTop, frame.paddingRight, frame.paddingBottom, frame.paddingLeft] = layout.padding;
    frame.counterAxisAlignItems = { start: 'MIN', center: 'CENTER', end: 'MAX' }[layout.align];
    for (const [node, child] of kids) {
      if (!child.absolute) continue;
      node.layoutPositioning = 'ABSOLUTE';
      place(node, child);
    }
  };

  const page = figma.currentPage;
  const right = page.children.reduce((edge, node) => Math.max(edge, node.x + node.width), -160);
  const frame = await make(Object.assign({}, file.page, { x: right + 160, y: 0 }), page);
  return { frame, count, missing: [...missing] };
}

/* ---------------------------------------------------------------------------- export */

const short = (n) => Math.round(n * 100) / 100;
const hex = (paint) => {
  const part = (n) => Math.round(n * 255).toString(16).padStart(2, '0');
  const alpha = paint.opacity === undefined ? 1 : paint.opacity;
  return `#${part(paint.color.r)}${part(paint.color.g)}${part(paint.color.b)}${alpha < 1 ? ` / ${short(alpha)}` : ''}`;
};

/** A color the way the code writes it: var(--ink) when a variable is behind it. */
async function colorOf(paint) {
  if (paint.type !== 'SOLID') return paint.type.toLowerCase().replace(/_/g, ' ');
  const bound = paint.boundVariables && paint.boundVariables.color;
  if (bound) {
    const variable = await figma.variables.getVariableByIdAsync(bound.id);
    if (variable) return `${variable.codeSyntax.WEB || variable.name} (${hex(paint)})`;
  }
  return hex(paint);
}
const colorsOf = async (paints) => {
  const out = [];
  if (paints !== figma.mixed) for (const paint of paints) if (paint.visible !== false) out.push(await colorOf(paint));
  return out;
};

/** @returns {Promise<any>} */
async function describe(node) {
  /** @type {any} */
  const out = { type: node.type.toLowerCase(), name: node.name, x: short(node.x), y: short(node.y), w: short(node.width), h: short(node.height) };
  if (node.rotation) out.rotation = short(node.rotation);
  if (node.opacity !== undefined && node.opacity < 1) out.opacity = short(node.opacity);
  if (node.type === 'TEXT') {
    const parts = node.getStyledTextSegments(['fontName', 'fontSize', 'lineHeight', 'letterSpacing', 'fills', 'textDecoration']);
    out.align = node.textAlignHorizontal.toLowerCase();
    out.text = [];
    for (const part of parts) {
      out.text.push({
        characters: part.characters,
        font: `${part.fontName.family} ${part.fontName.style}`,
        size: short(part.fontSize),
        lineHeight: part.lineHeight.unit === 'AUTO' ? 'auto' : `${short(part.lineHeight.value)}${part.lineHeight.unit === 'PERCENT' ? '%' : 'px'}`,
        letterSpacing: part.letterSpacing.value ? `${short(part.letterSpacing.value)}${part.letterSpacing.unit === 'PERCENT' ? '%' : 'px'}` : undefined,
        color: (await colorsOf(part.fills)).join(', '),
      });
    }
    return out;
  }
  if ('fills' in node) {
    const fills = await colorsOf(node.fills);
    if (fills.length) out.fill = fills;
  }
  if ('strokes' in node && node.strokes.length) {
    const width = node.strokeWeight === figma.mixed ? [node.strokeTopWeight, node.strokeRightWeight, node.strokeBottomWeight, node.strokeLeftWeight] : node.strokeWeight;
    out.stroke = { color: await colorsOf(node.strokes), width };
  }
  if ('cornerRadius' in node && node.cornerRadius) {
    out.radius = node.cornerRadius === figma.mixed ? [node.topLeftRadius, node.topRightRadius, node.bottomRightRadius, node.bottomLeftRadius] : node.cornerRadius;
  }
  if ('effects' in node && node.effects.length) {
    out.effects = node.effects.filter((e) => e.visible).map((e) =>
      'offset' in e
        ? `${e.type === 'INNER_SHADOW' ? 'inset ' : ''}${e.offset.x}px ${e.offset.y}px ${e.radius}px ${e.spread || 0}px ${hex({ color: e.color, opacity: e.color.a })}`
        : `${e.type.toLowerCase().replace(/_/g, ' ')} ${'radius' in e ? e.radius : ''}`,
    );
  }
  if ('layoutMode' in node && node.layoutMode !== 'NONE') {
    out.layout = {
      direction: node.layoutMode === 'HORIZONTAL' ? 'row' : node.layoutMode === 'VERTICAL' ? 'column' : 'grid',
      gap: node.itemSpacing,
      padding: [node.paddingTop, node.paddingRight, node.paddingBottom, node.paddingLeft],
      justify: node.primaryAxisAlignItems.toLowerCase(),
      align: node.counterAxisAlignItems.toLowerCase(),
    };
  }
  // icons are shown in the picture; their inner paths are noise here
  const drawing = 'children' in node && node.children.length && node.children.every((c) => ['VECTOR', 'BOOLEAN_OPERATION', 'ELLIPSE', 'LINE', 'GROUP'].includes(c.type));
  if ('children' in node && !drawing) {
    const children = node.children.filter((c) => c.visible);
    if (children.length) {
      out.children = [];
      for (const child of children) out.children.push(await describe(child));
    }
  }
  return out;
}

async function exportSelection() {
  const nodes = figma.currentPage.selection.filter((n) => 'children' in n);
  if (!nodes.length) throw new Error('Chọn ít nhất một frame rồi bấm xuất.');
  for (const node of nodes) {
    const spec = { format: 'site-design', version: 1, page: figma.currentPage.name, node: node.id, design: await describe(node) };
    // very long pages would go past what Figma can draw at twice the size
    const scale = Math.min(2, 8000 / Math.max(node.width, node.height));
    const png = await node.exportAsync({ format: 'PNG', constraint: { type: 'SCALE', value: scale } });
    figma.ui.postMessage({ type: 'file', name: node.name.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'design', spec: JSON.stringify(spec, null, 1), png });
  }
  return nodes.length;
}

/* ---------------------------------------------------------------------------- messages */

const selected = () => figma.currentPage.selection.filter((n) => 'children' in n).map((n) => n.name);
figma.on('selectionchange', () => figma.ui.postMessage({ type: 'selection', names: selected() }));

figma.ui.onmessage = async (message) => {
  try {
    if (message.type === 'ready') figma.ui.postMessage({ type: 'selection', names: selected() });
    if (message.type === 'import') {
      const file = JSON.parse(message.text);
      if (file.format !== 'site-layers' || file.version !== 1) throw new Error(`${message.name} không phải file .layers.json của site.`);
      const { frame, count, missing } = await build(file);
      figma.currentPage.selection = [frame];
      figma.viewport.scrollAndZoomIntoView([frame]);
      figma.ui.postMessage({
        type: 'done',
        text: `Đã nhập ${file.page.name}: ${count} layer.${missing.length ? ` Thiếu font: ${missing.join(', ')}, tạm dùng Inter.` : ''}`,
      });
    }
    if (message.type === 'export') {
      const n = await exportSelection();
      figma.ui.postMessage({ type: 'done', text: `Đã xuất ${n} frame. Gửi file .design.json và .png để bắt đầu code.` });
    }
  } catch (error) {
    figma.ui.postMessage({ type: 'error', text: error instanceof Error ? error.message : String(error) });
  }
};
