import {
  buildCanvasImagePreviewSrc,
  buildCanvasModuleAnchorHref,
  buildCanvasModuleHref,
  buildCanvasPageHref,
  CourseModule,
  CourseTemplateConfig,
} from '../data/courseData';

export type ExportImageMode = 'canvas-file-id' | 'relative';

export const THEME_CSS_RELATIVE_PATH = 'css/canvas-homepage-theme.css';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function slugify(value: string, fallback: string): string {
  const clean = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return clean || fallback;
}

export function getRelativeImagePathForModule(mod: CourseModule, index: number): string {
  return `images/module-${index + 1}-${slugify(mod.title, `module-${index + 1}`)}.jpg`;
}

export function getRelativeHeroImagePath(): string {
  return 'images/hero-course-banner.jpg';
}

/**
 * Generates the complete, cleanly namespaced (.fire-hp*) CSS stylesheet
 * designed to be uploaded directly into the Canvas LMS Theme Editor.
 */
export function generateCanvasThemeCss(
  config: CourseTemplateConfig,
  moduleCount: number
): string {
  const { gold, black, white, silver } = config.colors;
  const desktopCols = Math.min(Math.max(moduleCount, 1), 3);

  return `/* ==========================================================================
   ${config.courseCode || 'Course'} ${config.courseTitle || 'Homepage'} — Canvas LMS Theme Stylesheet
   Upload to Canvas Theme Editor (CSS) or include via <link> in standalone HTML.
   All selectors are strictly scoped to .fire-hp* to avoid Canvas UI conflicts.
   ========================================================================== */

:root {
  --fire-gold: ${gold};
  --fire-gold-hover: ${gold};
  --fire-black: ${black};
  --fire-black-hover: #333333;
  --fire-white: ${white};
  --fire-silver: ${silver};
  --fire-muted: #595959;
  --fire-body: #4A4A4A;
  --fire-surface: #F5F5F5;
  --fire-surface-alt: #F7F7F7;
  --fire-border-subtle: #333333;
  --fire-font-display: 'Bricolage Grotesque', 'Lato', 'Helvetica Neue', Arial, sans-serif;
  --fire-font-sans: 'Plus Jakarta Sans', 'Lato', 'Helvetica Neue', Arial, sans-serif;
  --fire-font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
}

/* Canvas Page Full-Width Expansion (activates only on pages containing .fire-hp) */
#wiki_page_show .show-content:has(.fire-hp),
.user_content:has(.fire-hp) {
  max-width: none;
  width: 100%;
  padding-left: 0;
  padding-right: 0;
}

/* Root Architectural Wrapper — Full Width, Zero Outer Gaps */
.fire-hp {
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 0;
  font-family: var(--fire-font-sans);
  color: var(--fire-black);
  background-color: var(--fire-white);
  border: 1px solid var(--fire-black);
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
}

.fire-hp *,
.fire-hp *::before,
.fire-hp *::after {
  box-sizing: border-box;
}

.fire-hp a:focus-visible,
.fire-hp button:focus-visible {
  outline: 2px solid var(--fire-gold);
  outline-offset: 2px;
}

/* --------------------------------------------------------------------------
   BLOCK 1: SPLIT HERO (DARK EDITORIAL PANEL + FLUSH COURSE PHOTO)
   -------------------------------------------------------------------------- */
.fire-hp-hero {
  display: grid;
  grid-template-columns: minmax(340px, 5fr) minmax(0, 7fr);
  gap: 0;
  width: 100%;
  margin: 0;
  padding: 0;
  border-bottom: 1px solid var(--fire-black);
}

.fire-hp-hero-content {
  background-color: var(--fire-black);
  color: var(--fire-white);
  padding: 48px 44px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.fire-hp-kicker {
  margin: 0 0 14px 0;
  font-family: var(--fire-font-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.06em;
  color: #CCCCCC;
}

.fire-hp-title {
  margin: 0 0 18px 0;
  font-family: var(--fire-font-display);
  font-size: clamp(2.25rem, 3.8vw, 3.5rem);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: -0.02em;
  color: var(--fire-white);
  text-wrap: balance;
}

.fire-hp-lead {
  margin: 0;
  font-size: 16px;
  line-height: 1.65;
  color: #E0E0E0;
  max-width: 48ch;
}

.fire-hp-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 36px;
  padding-top: 28px;
  border-top: 1px solid var(--fire-border-subtle);
}

.fire-hp-hero-media {
  position: relative;
  margin: 0;
  padding: 0;
  min-height: 400px;
  background-color: var(--fire-black);
  border-left: 1px solid var(--fire-border-subtle);
  overflow: hidden;
}

.fire-hp-hero-img {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 400px;
  object-fit: cover;
  margin: 0;
  padding: 0;
}

.fire-hp-hero-caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  margin: 0;
  padding: 28px 32px 18px 32px;
  font-size: 12px;
  letter-spacing: 0.02em;
  color: #F5F5F5;
  background: linear-gradient(
    to top,
    rgba(25, 25, 25, 0.85) 0%,
    rgba(25, 25, 25, 0.35) 55%,
    rgba(25, 25, 25, 0) 100%
  );
}

/* Buttons */
.fire-hp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 22px;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: opacity 150ms ease, background-color 150ms ease, color 150ms ease, border-color 150ms ease;
}

.fire-hp-btn-gold {
  background-color: var(--fire-gold);
  color: var(--fire-black);
  border: 1px solid var(--fire-gold);
}

.fire-hp-btn-gold:hover,
.fire-hp-btn-gold:focus-visible {
  opacity: 0.9;
  color: var(--fire-black);
  text-decoration: none;
}

.fire-hp-btn-dark {
  background-color: var(--fire-black);
  color: var(--fire-white);
  border: 1px solid var(--fire-black);
}

.fire-hp-btn-dark:hover,
.fire-hp-btn-dark:focus-visible {
  background-color: var(--fire-black-hover);
  border-color: var(--fire-black-hover);
  color: var(--fire-white);
  text-decoration: none;
}

/* --------------------------------------------------------------------------
   BLOCK 2: CONTINUE WHERE YOU LEFT OFF BAND (#canvas-resume-container)
   -------------------------------------------------------------------------- */
.fire-hp-resume-band {
  background-color: var(--fire-surface);
  padding: 28px 44px;
  margin: 0;
  border-bottom: 1px solid var(--fire-black);
}

.fire-hp-resume-fallback {
  padding: 18px 22px;
  background-color: var(--fire-white);
  border: 1px solid var(--fire-silver);
  border-left: 6px solid var(--fire-gold);
  box-shadow: 0 2px 6px rgba(25, 25, 25, 0.08);
}

.fire-hp-resume-fallback-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.fire-hp-resume-fallback-badge {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.7px;
  color: var(--fire-muted);
  font-weight: 700;
}

.fire-hp-resume-fallback-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--fire-black);
  margin-top: 3px;
  line-height: 1.3;
}

.fire-hp-resume-fallback-btn {
  display: inline-block;
  padding: 10px 18px;
  background-color: var(--fire-gold);
  color: var(--fire-black);
  font-weight: 700;
  font-size: 14px;
  text-decoration: none;
  border: 1px solid var(--fire-black);
  white-space: nowrap;
  transition: opacity 150ms ease;
}

.fire-hp-resume-fallback-btn:hover {
  opacity: 0.9;
  color: var(--fire-black);
  text-decoration: none;
}

/* --------------------------------------------------------------------------
   BLOCK 3: FLUSH SPLIT — PROGRESS INSTRUCTIONS (ACCENT) + RESOURCE LIBRARY
   -------------------------------------------------------------------------- */
.fire-hp-info-split {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 0;
  width: 100%;
  margin: 0;
  padding: 0;
  border-bottom: 1px solid var(--fire-black);
}

.fire-hp-progress-block {
  background-color: var(--fire-gold);
  color: var(--fire-black);
  padding: 40px 44px;
  border-right: 1px solid var(--fire-black);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.fire-hp-section-heading {
  margin: 0 0 12px 0;
  font-family: var(--fire-font-display);
  font-size: clamp(1.375rem, 2vw, 1.75rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.015em;
  color: var(--fire-black);
}

.fire-hp-progress-copy {
  margin: 0;
  font-size: 17px;
  line-height: 1.6;
  font-weight: 500;
  color: var(--fire-black);
  max-width: 60ch;
}

.fire-hp-steps {
  margin: 28px 0 0 0;
  padding: 18px 0 0 0;
  border-top: 1px solid rgba(25, 25, 25, 0.25);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  font-size: 13px;
  font-weight: 500;
  color: var(--fire-black);
}

.fire-hp-step-num {
  font-family: var(--fire-font-mono);
  font-weight: 700;
}

.fire-hp-resource-block {
  background-color: var(--fire-white);
  color: var(--fire-black);
  padding: 40px 44px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.fire-hp-resource-copy {
  margin: 0 0 28px 0;
  font-size: 15px;
  line-height: 1.65;
  color: var(--fire-body);
  max-width: 52ch;
}

/* --------------------------------------------------------------------------
   BLOCK 4 & 5: COURSE MODULES HEADER + FLUSH MODULE COLUMNS
   -------------------------------------------------------------------------- */
.fire-hp-modules-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background-color: var(--fire-black);
  color: var(--fire-white);
  padding: 20px 44px;
  margin: 0;
  border-bottom: 1px solid var(--fire-black);
}

.fire-hp-modules-bar-title-group {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 12px;
}

.fire-hp-modules-heading {
  margin: 0;
  font-family: var(--fire-font-display);
  font-size: 22px;
  font-weight: 700;
  color: var(--fire-white);
}

.fire-hp-modules-meta {
  font-family: var(--fire-font-mono);
  font-size: 12px;
  color: #CCCCCC;
}

.fire-hp-modules-all-link {
  font-size: 14px;
  font-weight: 600;
  color: var(--fire-gold);
  text-decoration: none;
  white-space: nowrap;
}

.fire-hp-modules-all-link:hover,
.fire-hp-modules-all-link:focus-visible {
  text-decoration: underline;
  text-underline-offset: 4px;
  color: var(--fire-gold);
}

.fire-hp-modules-grid {
  display: grid;
  grid-template-columns: repeat(${desktopCols}, minmax(0, 1fr));
  gap: 0;
  width: 100%;
  margin: 0;
  padding: 0;
  border-bottom: 1px solid var(--fire-black);
}

.fire-hp-module-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: var(--fire-white);
  border-right: 1px solid var(--fire-black);
  border-bottom: 1px solid var(--fire-black);
  margin-bottom: -1px;
}

.fire-hp-module-card:nth-child(${desktopCols}n),
.fire-hp-module-card:last-child {
  border-right: none;
}

.fire-hp-module-media {
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background-color: var(--fire-black);
  border-bottom: 1px solid var(--fire-black);
}

.fire-hp-module-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  margin: 0;
  padding: 0;
  transition: transform 250ms cubic-bezier(0.16, 1, 0.3, 1);
}

.fire-hp-module-card:hover .fire-hp-module-img {
  transform: scale(1.02);
}

.fire-hp-module-body {
  padding: 28px 30px;
  flex: 1;
}

.fire-hp-module-index {
  margin: 0 0 8px 0;
  font-family: var(--fire-font-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--fire-muted);
}

.fire-hp-module-title {
  margin: 0 0 10px 0;
  font-family: var(--fire-font-display);
  font-size: 22px;
  font-weight: 700;
  line-height: 1.25;
  color: var(--fire-black);
}

.fire-hp-module-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--fire-body);
  max-width: 52ch;
}

.fire-hp-module-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 30px;
  background-color: var(--fire-surface-alt);
  color: var(--fire-black);
  text-decoration: none;
  font-size: 14px;
  font-weight: 700;
  border-top: 1px solid var(--fire-black);
  transition: background-color 150ms ease, color 150ms ease;
}

.fire-hp-module-cta:hover,
.fire-hp-module-cta:focus-visible {
  background-color: var(--fire-gold);
  color: var(--fire-black);
  text-decoration: none;
}

/* --------------------------------------------------------------------------
   BLOCK 6: INSTITUTIONAL NAVIGATION FOOTER STRIP
   -------------------------------------------------------------------------- */
.fire-hp-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 24px;
  background-color: var(--fire-black);
  color: var(--fire-white);
  padding: 22px 44px;
  margin: 0;
}

.fire-hp-footer-brand {
  font-size: 13px;
  color: #CCCCCC;
}

.fire-hp-footer-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
}

.fire-hp-footer-link {
  font-size: 13px;
  font-weight: 600;
  color: var(--fire-white);
  text-decoration: none;
  white-space: nowrap;
  transition: color 150ms ease;
}

.fire-hp-footer-link:hover,
.fire-hp-footer-link:focus-visible {
  color: var(--fire-gold);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.fire-hp-footer-link-accent {
  color: var(--fire-gold);
}

/* --------------------------------------------------------------------------
   RESPONSIVE BREAKPOINTS
   -------------------------------------------------------------------------- */
@media (max-width: 1024px) {
  .fire-hp-hero {
    grid-template-columns: 1fr;
  }

  .fire-hp-hero-media {
    border-left: none;
    border-top: 1px solid var(--fire-border-subtle);
    min-height: 320px;
  }

  .fire-hp-hero-img {
    min-height: 320px;
  }

  .fire-hp-info-split {
    grid-template-columns: 1fr;
  }

  .fire-hp-progress-block {
    border-right: none;
    border-bottom: 1px solid var(--fire-black);
  }

  .fire-hp-modules-grid {
    grid-template-columns: 1fr;
  }

  .fire-hp-module-card {
    border-right: none;
    margin-bottom: 0;
  }

  .fire-hp-module-card:last-child {
    border-bottom: none;
  }
}

@media (max-width: 640px) {
  .fire-hp-hero-content,
  .fire-hp-progress-block,
  .fire-hp-resource-block {
    padding: 28px 22px;
  }

  .fire-hp-resume-band {
    padding: 20px 22px;
  }

  .fire-hp-modules-bar,
  .fire-hp-footer {
    padding: 18px 22px;
  }

  .fire-hp-module-body {
    padding: 24px 22px;
  }

  .fire-hp-module-cta {
    padding: 15px 22px;
  }

  .fire-hp-hero-caption {
    padding: 20px 22px 14px 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fire-hp *,
  .fire-hp *::before,
  .fire-hp *::after {
    transition-duration: 0.01ms !important;
  }
}
`;
}

/**
 * Generates clean, semantic Canvas Page HTML with ZERO inline styles.
 * Defaults to Canvas file preview image src format: /courses/[courseid]/files/[imageid]/preview
 */
export function generateCanvasHtml(
  config: CourseTemplateConfig,
  modules: CourseModule[],
  imageMode: ExportImageMode = 'canvas-file-id'
): string {
  const courseHome = esc(buildCanvasPageHref(config.courseId, config.homepagePageId, ''));
  const modulesUrl = esc(buildCanvasPageHref(config.courseId, config.modulesPageId, '/modules'));
  const resourceUrl = esc(
    buildCanvasModuleAnchorHref(config.courseId, config.resourceLibraryModuleId)
  );

  const heroImgSrc = esc(
    imageMode === 'canvas-file-id'
      ? buildCanvasImagePreviewSrc(config.courseId, config.heroImageId)
      : getRelativeHeroImagePath()
  );

  const moduleBlocksHtml = modules
    .map((mod, idx) => {
      const modUrl = esc(buildCanvasModuleHref(config.courseId, mod));
      const modImgSrc = esc(
        imageMode === 'canvas-file-id'
          ? buildCanvasImagePreviewSrc(config.courseId, mod.imageId)
          : getRelativeImagePathForModule(mod, idx)
      );

      return `      <article class="fire-hp-module-card">
        <div class="fire-hp-module-media">
          <img class="fire-hp-module-img" src="${modImgSrc}" alt="${esc(mod.imageAlt)}" />
        </div>
        <div class="fire-hp-module-body">
          <p class="fire-hp-module-index">${esc(mod.indexLabel)}</p>
          <h3 class="fire-hp-module-title">${esc(mod.title)}</h3>
          <p class="fire-hp-module-desc">${esc(mod.subtitle)}</p>
        </div>
        <a class="fire-hp-module-cta" href="${modUrl}">
          <span>Enter ${esc(mod.indexLabel)}</span>
          <span aria-hidden="true">&#10140;</span>
        </a>
      </article>`;
    })
    .join('\n');

  const kickerLine = [config.courseCode.trim(), config.courseKicker.trim()]
    .filter(Boolean)
    .map(esc)
    .join(' &middot; ');

  const stepsHtml = config.progressSteps
    .map(
      (step, idx) =>
        `        <span><strong class="fire-hp-step-num">0${idx + 1}.</strong> ${esc(step)}</span>`
    )
    .join('\n        <span aria-hidden="true">&middot;</span>\n');

  return `<!-- ${esc(config.courseCode)} ${esc(config.courseTitle)} — Canvas LMS Course Homepage -->
<!-- Requires canvas-homepage-theme.css uploaded in your Canvas Theme -->
<div class="fire-hp">

  <!-- BLOCK 1: SPLIT HERO -->
  <section class="fire-hp-hero" aria-label="Course introduction">
    <div class="fire-hp-hero-content">
      <div>
        <p class="fire-hp-kicker">${kickerLine}</p>
        <h1 class="fire-hp-title">${esc(config.courseTitle)}</h1>
        <p class="fire-hp-lead">${esc(config.heroLead)}</p>
      </div>
      <div class="fire-hp-hero-actions">
        <a class="fire-hp-btn fire-hp-btn-gold" href="${modulesUrl}"><span aria-hidden="true">&#128464;</span> ${esc(config.modulesCtaLabel)} <span aria-hidden="true">&#10140;</span></a>
      </div>
    </div>
    <div class="fire-hp-hero-media">
      <img class="fire-hp-hero-img" src="${heroImgSrc}" alt="${esc(config.heroImageAlt)}" />
      ${config.heroCaption.trim() ? `<p class="fire-hp-hero-caption">${esc(config.heroCaption)}</p>` : ''}
    </div>
  </section>

  <!-- BLOCK 2: CONTINUE WHERE YOU LEFT OFF (#canvas-resume-container) -->
  <section class="fire-hp-resume-band" aria-label="Continue where you left off">
    <div id="canvas-resume-container">
      <!-- Automatically populated by your Canvas Theme resume script -->
      <div class="fire-hp-resume-fallback">
        <div class="fire-hp-resume-fallback-row">
          <div>
            <div class="fire-hp-resume-fallback-badge">Course Progress</div>
            <div class="fire-hp-resume-fallback-title">Continue Where You Left Off</div>
          </div>
          <a class="fire-hp-resume-fallback-btn" href="${modulesUrl}">Open Modules <span aria-hidden="true">&#10140;</span></a>
        </div>
      </div>
    </div>
  </section>

  <!-- BLOCK 3: PROGRESS TRACKING INSTRUCTIONS + RESOURCE LIBRARY -->
  <section class="fire-hp-info-split" aria-label="Progress instructions and resource library">
    <div class="fire-hp-progress-block">
      <div>
        <h2 class="fire-hp-section-heading">${esc(config.progressHeading)}</h2>
        <p class="fire-hp-progress-copy">${esc(config.progressInstruction)}</p>
      </div>
      <div class="fire-hp-steps">
${stepsHtml}
      </div>
    </div>
    <div class="fire-hp-resource-block">
      <div>
        <h2 class="fire-hp-section-heading">${esc(config.resourceHeading)}</h2>
        <p class="fire-hp-resource-copy">${esc(config.resourceDescription)}</p>
      </div>
      <div>
        <a class="fire-hp-btn fire-hp-btn-dark" href="${resourceUrl}"><span aria-hidden="true">&#128366;</span> ${esc(config.resourceButtonLabel)} <span aria-hidden="true">&#10140;</span></a>
      </div>
    </div>
  </section>

  <!-- BLOCK 4 & 5: COURSE MODULES -->
  <section aria-label="Course modules">
    <div class="fire-hp-modules-bar">
      <div class="fire-hp-modules-bar-title-group">
        <h2 class="fire-hp-modules-heading">${esc(config.modulesSectionHeading)}</h2>
        <span class="fire-hp-modules-meta">${esc(config.modulesSectionMeta)}</span>
      </div>
      <a class="fire-hp-modules-all-link" href="${modulesUrl}">View All Modules <span aria-hidden="true">&#10140;</span></a>
    </div>
    <div class="fire-hp-modules-grid">
${moduleBlocksHtml}
    </div>
  </section>

  <!-- BLOCK 6: FOOTER NAVIGATION STRIP -->
  <footer class="fire-hp-footer">
    <span class="fire-hp-footer-brand">${esc(config.footerLabel)}</span>
    <nav class="fire-hp-footer-nav" aria-label="Footer course links">
      <a class="fire-hp-footer-link fire-hp-footer-link-accent" href="${courseHome}">Course Homepage</a>
      <a class="fire-hp-footer-link" href="${modulesUrl}">Canvas Modules</a>
      <a class="fire-hp-footer-link" href="${resourceUrl}">Resource Library</a>
    </nav>
  </footer>

</div>`;
}

/**
 * Generates a standalone index.html document referencing the external CSS file
 * and image sources in the selected format.
 */
export function generateStandaloneHtml(
  config: CourseTemplateConfig,
  modules: CourseModule[],
  imageMode: ExportImageMode = 'canvas-file-id'
): string {
  const bodySnippet = generateCanvasHtml(config, modules, imageMode);

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(config.courseCode)} ${esc(config.courseTitle)} — Course Homepage</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${THEME_CSS_RELATIVE_PATH}" />
</head>
<body class="fire-hp-standalone-body">
${bodySnippet}
</body>
</html>
`;
}
