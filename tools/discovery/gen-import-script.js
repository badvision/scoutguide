// Generates tools/importer/import-<template>.js (excat-import-script shape) for one template.
// Usage: node gen-import-script.js <template>
const fs = require('fs');
const path = require('path');

const repo = '/backups/badvision/scoutguide/repo';
const name = process.argv[2];
const pt = JSON.parse(fs.readFileSync(`${repo}/tools/importer/page-templates.json`, 'utf8'));
const tpl = pt.templates.find((t) => t.name === name);
if (!tpl) throw new Error(`no template ${name}`);
const blocks = [...new Set(tpl.blocks.map((b) => b.name))];
const missing = blocks.filter((b) => !fs.existsSync(`${repo}/tools/importer/parsers/${b}.js`));
if (missing.length) throw new Error(`missing parsers: ${missing.join(', ')}`);
const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const tdir = `${repo}/tools/importer/transformers`;
const tfiles = fs.readdirSync(tdir).filter((f) => f.endsWith('.js')).sort();
const sectionsFile = tfiles.find((f) => /-sections\.js$/.test(f));
const correctionsFile = tfiles.find((f) => /-page-corrections\.js$/.test(f));
const fragmentFiles = tfiles.filter((f) => /-fragment(s)?(-[a-z0-9-]+)?\.js$/.test(f));
const otherFiles = tfiles.filter((f) => f !== sectionsFile && f !== correctionsFile && !fragmentFiles.includes(f));
const tvar = (f) => `${camel(path.basename(f, '.js'))}Transformer`;

const imports = [
  ...blocks.map((b) => `import ${camel(b)}Parser from './parsers/${b}.js';`),
  ...tfiles.map((f) => `import ${tvar(f)} from './transformers/${f}';`),
].join('\n');

const src = `/* eslint-disable */
/* global WebImporter */
// Import script for template "${name}" (generated from tools/importer/page-templates.json).

${imports}

const PAGE_TEMPLATE = ${JSON.stringify(tpl, null, 2)};

const parsers = {
${blocks.map((b) => `  '${b}': ${camel(b)}Parser,`).join('\n')}
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [${sectionsFile ? tvar(sectionsFile) : ''}];
const fragmentTransformers = [${fragmentFiles.map(tvar).join(', ')}];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [${correctionsFile ? tvar(correctionsFile) : ''}];
const transformers = [${otherFiles.map(tvar).join(', ')}, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(\`Transformer failed at \${hookName}:\`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return \`\${origin}\${pathname.replace(/\\/$/, '')}\`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      pageBlocks.push({ name: blockDef.name, selector, element });
    });
  };
  template.blocks.forEach((blockDef) => {
    const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
    (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
  });
  template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
  return pageBlocks;
}

// Runs the early transformers, then marks each block and section target with an attribute: the
// importer re-creates the body before transform, so only attributes survive, not element references.
function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const target = (section.selector || []).map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
    if (!target) return section;
    target.setAttribute('data-excat-section', String(i));
    return { ...section, selector: [\`[data-excat-section="\${i}"]\`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(\`[data-excat-block="\${i}"]\`) }))
      .filter((block) => block.element);
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(\`Failed to parse \${block.name} (\${block.selector}):\`, e); }
    });

    executeTransformers('afterTransform', main, payload);

    main.appendChild(document.createElement('hr'));
    // Page metadata: the importer's head-derived fields plus the template name (drives template
    // styling, e.g. the transparent homepage header).
    const meta = WebImporter.Blocks.getMetadata(document);
    meta.Template = PAGE_TEMPLATE.name;
    main.append(WebImporter.Blocks.getMetadataBlock(document, meta));
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // A fragment's nodes left \`main\` before afterTransform: finalize it the same way, without the
    // page-only section breaks and metadata.
    params.fragments.forEach(({ element }) => {
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
    });

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\\/$/, '')
      .replace(/\\.html?$/, '');
    // Decode + NFKC so slugs written in Unicode "styled" letters (e.g. math bold) map to ASCII
    // instead of sanitizing to an empty segment (which would overwrite the parent page).
    let docPath = rawPath;
    try { docPath = decodeURIComponent(rawPath).normalize('NFKC'); } catch (e) { /* keep encoded */ }
    if (docPath.includes('%')) docPath = rawPath;
    const path = WebImporter.FileUtils.sanitizePath(docPath === '' ? '/index' : docPath);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
`;
fs.writeFileSync(`${repo}/tools/importer/import-${name}.js`, src);
console.log(`wrote tools/importer/import-${name}.js (${blocks.length} parsers, ${tfiles.length} transformers)`);
