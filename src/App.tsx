import { useEffect, useState } from 'react';
import {
  buildCanvasPageHref,
  CourseModule,
  CourseTemplateConfig,
  DEFAULT_TEMPLATE_CONFIG,
  INITIAL_MODULES,
} from './data/courseData';
import { CanvasResumeWidget, ResumePreviewMode } from './components/CanvasResumeWidget';
import { SafeImage } from './components/SafeImage';
import { ModulePreviewModal } from './components/ModulePreviewModal';
import { ResourceLibraryModal } from './components/ResourceLibraryModal';
import { CanvasExportDrawer } from './components/CanvasExportDrawer';
import { CourseCustomizerDrawer } from './components/CourseCustomizerDrawer';

const STORAGE_KEY_CONFIG = 'canvas_homepage_template_config_v1';
const STORAGE_KEY_MODULES = 'canvas_homepage_template_modules_v1';

function loadStoredConfig(): CourseTemplateConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_CONFIG);
    if (!raw) return DEFAULT_TEMPLATE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<CourseTemplateConfig>;
    return {
      ...DEFAULT_TEMPLATE_CONFIG,
      ...parsed,
      colors: { ...DEFAULT_TEMPLATE_CONFIG.colors, ...(parsed.colors || {}) },
      progressSteps:
        Array.isArray(parsed.progressSteps) && parsed.progressSteps.length === 3
          ? (parsed.progressSteps as [string, string, string])
          : DEFAULT_TEMPLATE_CONFIG.progressSteps,
    };
  } catch {
    return DEFAULT_TEMPLATE_CONFIG;
  }
}

function loadStoredModules(): CourseModule[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_MODULES);
    if (!raw) return INITIAL_MODULES;
    const parsed = JSON.parse(raw) as CourseModule[];
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    return INITIAL_MODULES;
  } catch {
    return INITIAL_MODULES;
  }
}

export default function App() {
  const [modules, setModules] = useState<CourseModule[]>(loadStoredModules);
  const [templateConfig, setTemplateConfig] = useState<CourseTemplateConfig>(loadStoredConfig);
  const [resumePreviewMode, setResumePreviewMode] = useState<ResumePreviewMode>('student');

  const [isModulesModalOpen, setIsModulesModalOpen] = useState(false);
  const [activeModuleId, setActiveModuleId] = useState<number | null>(null);
  const [highlightedItemId, setHighlightedItemId] = useState<string | null>(null);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [homeNotice, setHomeNotice] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(templateConfig));
    } catch {
      // Ignore quota errors (e.g., large uploaded preview images)
    }
  }, [templateConfig]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_MODULES, JSON.stringify(modules));
    } catch {
      // Ignore quota errors
    }
  }, [modules]);

  const openModuleView = (moduleId: number | null, itemId: string | null = null) => {
    setActiveModuleId(moduleId);
    setHighlightedItemId(itemId);
    setIsModulesModalOpen(true);
  };

  const handleToggleItem = (moduleId: number, itemId: string) => {
    setModules((prev) =>
      prev.map((mod) =>
        mod.id === moduleId
          ? {
              ...mod,
              items: mod.items.map((item) =>
                item.id === itemId ? { ...item, completed: !item.completed } : item
              ),
            }
          : mod
      )
    );
    if (resumePreviewMode !== 'student') {
      setResumePreviewMode('student');
    }
  };

  const handleResetProgress = () => {
    setModules((prev) =>
      prev.map((mod, mIdx) => ({
        ...mod,
        items: mod.items.map((item, iIdx) => ({
          ...item,
          completed: mIdx === 0 || (mIdx === 1 && iIdx === 0),
        })),
      }))
    );
    setResumePreviewMode('student');
  };

  const handleResetTemplate = () => {
    setTemplateConfig(DEFAULT_TEMPLATE_CONFIG);
    setModules(INITIAL_MODULES);
    setResumePreviewMode('student');
    try {
      window.localStorage.removeItem(STORAGE_KEY_CONFIG);
      window.localStorage.removeItem(STORAGE_KEY_MODULES);
    } catch {
      // ignore
    }
  };

  const handleCourseHomepageClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setHomeNotice(true);
    window.setTimeout(() => setHomeNotice(false), 2600);
  };

  const { gold, black, white } = templateConfig.colors;
  const courseHomeHref = buildCanvasPageHref(
    templateConfig.courseId,
    templateConfig.homepagePageId,
    ''
  );
  const kickerDisplay = [templateConfig.courseCode.trim(), templateConfig.courseKicker.trim()]
    .filter(Boolean)
    .join(' · ');

  const moduleGridClass =
    modules.length === 1
      ? 'grid-cols-1'
      : modules.length === 2
        ? 'grid-cols-1 lg:grid-cols-2'
        : 'grid-cols-1 lg:grid-cols-3';

  return (
    <div
      id="course-home"
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: white, color: black }}
    >
      {/* TOP BAR CONTRACT: 3 Zones (Single-Line Brand — 4 Single-Line Nav Links — 1 Primary Action) */}
      <header
        className="sticky top-0 z-30 text-white border-b border-[#333333]"
        style={{ backgroundColor: black }}
      >
        <div className="w-full px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#course-home"
            onClick={(e) => {
              e.preventDefault();
              handleCourseHomepageClick();
            }}
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity duration-150"
          >
            {templateConfig.courseCode || 'COURSE'}
          </a>

          <nav
            aria-label="Course navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#E0E0E0]"
          >
            <a
              href="#course-home"
              onClick={(e) => {
                e.preventDefault();
                handleCourseHomepageClick();
              }}
              className="hover:text-white hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Course Home
            </a>
            <a
              href="#progress"
              className="hover:text-white hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Progress
            </a>
            <a
              href="#modules"
              className="hover:text-white hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Modules
            </a>
            <a
              href="#resources"
              className="hover:text-white hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Resources
            </a>
          </nav>

          <div className="shrink-0 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsCustomizerOpen(true)}
              className="px-4 py-2 text-xs font-bold text-white border border-[#808080] hover:border-white hover:bg-white/10 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Customize
            </button>
            <button
              type="button"
              onClick={() => setIsExportOpen(true)}
              className="px-4 py-2 text-xs font-bold hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer border"
              style={{ backgroundColor: gold, color: black, borderColor: gold }}
            >
              Export ZIP / HTML
            </button>
          </div>
        </div>
      </header>

      {/* MAIN ZERO-GAP ARCHITECTURAL BLOCK CANVAS */}
      <main className="flex-1 w-full">
        {/* BLOCK 1: SPLIT HERO (DARK EDITORIAL BLOCK + FULL-BLEED PHOTOGRAPH) */}
        <section
          aria-label="Course introduction"
          className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch border-b"
          style={{ borderColor: black }}
        >
          <div
            className="lg:col-span-5 text-white p-8 sm:p-12 lg:p-14 flex flex-col justify-between"
            style={{ backgroundColor: black }}
          >
            <div>
              {kickerDisplay && (
                <p className="text-xs font-mono tracking-wide text-[#CCCCCC]">{kickerDisplay}</p>
              )}
              <h1 className="text-4xl sm:text-5xl xl:text-[3.5rem] font-bold text-white tracking-tight leading-[1.06] mt-4">
                {templateConfig.courseTitle}
              </h1>
              <p className="text-base text-[#E0E0E0] leading-relaxed mt-5 max-w-md">
                {templateConfig.heroLead}
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#333333]">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openModuleView(null)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  style={{ backgroundColor: gold, color: black }}
                >
                  <span aria-hidden="true" className="text-base leading-none">
                    &#128464;
                  </span>
                  <span>{templateConfig.modulesCtaLabel}</span>
                  <span aria-hidden="true" className="leading-none">
                    &#10140;
                  </span>
                </button>
              </div>

              {homeNotice && (
                <p role="status" className="mt-3 text-xs font-mono" style={{ color: gold }}>
                  Linked to Canvas Course Homepage ({courseHomeHref})
                </p>
              )}
            </div>
          </div>

          <div
            className="lg:col-span-7 relative min-h-[300px] sm:min-h-[400px] lg:min-h-[480px] border-t border-[#333333] lg:border-t-0 lg:border-l lg:border-[#333333]"
            style={{ backgroundColor: black }}
          >
            <SafeImage
              src={templateConfig.heroImageUrl}
              alt={templateConfig.heroImageAlt}
              fallbackLabel={`${templateConfig.courseCode} — ${templateConfig.courseTitle}`}
              className="w-full h-full object-cover block"
            />
            {templateConfig.heroCaption.trim() && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#191919]/85 via-[#191919]/35 to-transparent px-6 py-4 sm:px-8 sm:py-5">
                <p className="text-xs text-[#F5F5F5] tracking-wide">
                  {templateConfig.heroCaption}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* BLOCK 2: CONTINUE WHERE YOU LEFT OFF WIDGET BAND (#canvas-resume-container) */}
        <section
          id="progress"
          aria-label="Continue where you left off"
          className="bg-[#F5F5F5] px-6 py-7 sm:px-10 lg:px-14 lg:py-9 border-b"
          style={{ borderColor: black }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 text-xs text-[#595959] font-medium">
              <span className="font-mono font-semibold" style={{ color: black }}>
                #canvas-resume-container
              </span>
              <span aria-hidden="true">·</span>
              <span>Course ID {templateConfig.courseId || '[courseid]'}</span>
            </div>

            <div
              className="inline-flex items-center border bg-white"
              style={{ borderColor: black }}
              role="group"
              aria-label="Preview resume widget state"
            >
              {(
                [
                  ['student', 'Student'],
                  ['instructor', 'Instructor'],
                  ['completed', 'All Caught Up'],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setResumePreviewMode(mode)}
                  className="px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
                  style={
                    resumePreviewMode === mode
                      ? { backgroundColor: black, color: white }
                      : { backgroundColor: white, color: black }
                  }
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <CanvasResumeWidget
            modules={modules}
            previewMode={resumePreviewMode}
            onActionClick={(moduleId, itemId) => openModuleView(moduleId, itemId)}
          />
        </section>

        {/* BLOCK 3: FLUSH SPLIT — HOW PROGRESS TRACKING WORKS + RESOURCE LIBRARY */}
        <section
          aria-label="Progress instructions and resource library"
          className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch border-b"
          style={{ borderColor: black }}
        >
          {/* Left Accent Architectural Block */}
          <div
            className="lg:col-span-7 p-8 sm:p-10 lg:p-14 lg:border-r flex flex-col justify-between"
            style={{ backgroundColor: gold, color: black, borderColor: black }}
          >
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                {templateConfig.progressHeading}
              </h2>
              <p className="text-base sm:text-lg font-medium leading-relaxed mt-3.5 max-w-2xl">
                {templateConfig.progressInstruction}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#191919]/25 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm font-medium">
              {templateConfig.progressSteps.map((step, idx) => (
                <span key={idx} className="inline-flex items-center gap-3">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>
                    <strong className="font-mono">0{idx + 1}.</strong> {step}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Right White Architectural Block: Resource Library */}
          <div
            id="resources"
            className="lg:col-span-5 p-8 sm:p-10 lg:p-14 border-t lg:border-t-0 flex flex-col justify-between"
            style={{ backgroundColor: white, color: black, borderColor: black }}
          >
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                {templateConfig.resourceHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#4A4A4A] leading-relaxed mt-3.5">
                {templateConfig.resourceDescription}
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setIsResourcesOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                style={{ backgroundColor: black, color: white }}
              >
                <span aria-hidden="true" className="text-base leading-none">
                  &#128366;
                </span>
                <span>{templateConfig.resourceButtonLabel}</span>
                <span aria-hidden="true" className="leading-none">
                  &#10140;
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* BLOCK 4 & 5: MODULES HEADER BAND + FLUSH MODULE BLOCKS */}
        <section id="modules" aria-label="Course modules">
          <div
            className="text-white px-8 sm:px-10 lg:px-14 py-5 flex flex-wrap items-center justify-between gap-4 border-b"
            style={{ backgroundColor: black, borderColor: black }}
          >
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {templateConfig.modulesSectionHeading}
              </h2>
              {templateConfig.modulesSectionMeta.trim() && (
                <span className="text-xs font-mono text-[#CCCCCC]">
                  {templateConfig.modulesSectionMeta}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => openModuleView(null)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              style={{ color: gold }}
            >
              <span>View All Modules in Canvas</span>
              <span aria-hidden="true" className="leading-none">
                &#10140;
              </span>
            </button>
          </div>

          {/* FLUSH ZERO-GAP MODULE BLOCKS */}
          <div
            className={`grid ${moduleGridClass} gap-0 border-b`}
            style={{ borderColor: black }}
          >
            {modules.map((mod) => {
              const completedCount = mod.items.filter((i) => i.completed).length;
              const totalCount = mod.items.length;

              return (
                <article
                  key={mod.id}
                  className="flex flex-col justify-between group border-b lg:border-r last:border-r-0 -mb-px"
                  style={{ backgroundColor: white, borderColor: black }}
                >
                  <div>
                    <div
                      className="aspect-[4/3] w-full overflow-hidden border-b"
                      style={{ backgroundColor: black, borderColor: black }}
                    >
                      <SafeImage
                        src={mod.image}
                        alt={mod.imageAlt}
                        fallbackLabel={`${mod.indexLabel} — ${mod.title}`}
                        className="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="p-7 sm:p-8">
                      <div className="flex items-center gap-2 text-xs text-[#595959] font-medium">
                        <span className="font-mono font-semibold" style={{ color: black }}>
                          {mod.indexLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {completedCount}/{totalCount} required items
                        </span>
                      </div>

                      <h3
                        className="text-xl sm:text-2xl font-bold tracking-tight mt-2.5 leading-snug"
                        style={{ color: black }}
                      >
                        {mod.title}
                      </h3>

                      <p className="text-sm text-[#4A4A4A] leading-relaxed mt-3">
                        {mod.subtitle}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openModuleView(mod.id)}
                    className="w-full px-7 sm:px-8 py-4 bg-[#F7F7F7] hover:bg-[#F1B300] border-t flex items-center justify-between text-sm font-bold transition-colors duration-150 cursor-pointer"
                    style={{ color: black, borderColor: black }}
                  >
                    <span>Enter {mod.indexLabel}</span>
                    <span aria-hidden="true" className="leading-none">
                      &#10140;
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* BLOCK 6: INSTITUTIONAL NAVIGATION FOOTER STRIP (ZERO GAP) */}
        <footer
          className="text-white px-8 sm:px-10 lg:px-14 py-6 flex flex-wrap items-center justify-between gap-6"
          style={{ backgroundColor: black }}
        >
          <div className="text-xs sm:text-sm text-[#CCCCCC]">{templateConfig.footerLabel}</div>

          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-semibold">
            <button
              type="button"
              onClick={handleCourseHomepageClick}
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              style={{ color: gold }}
            >
              Course Homepage
            </button>
            <button
              type="button"
              onClick={() => openModuleView(null)}
              className="text-white hover:opacity-80 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Canvas Modules
            </button>
            <button
              type="button"
              onClick={() => setIsResourcesOpen(true)}
              className="text-white hover:opacity-80 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Resource Library
            </button>
            <button
              type="button"
              onClick={() => setIsCustomizerOpen(true)}
              className="text-[#CCCCCC] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Customize Template
            </button>
            <button
              type="button"
              onClick={() => setIsExportOpen(true)}
              className="text-[#CCCCCC] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Export ZIP / HTML
            </button>
          </div>
        </footer>
      </main>

      {/* INTERACTIVE MODALS & DRAWERS */}
      <ModulePreviewModal
        isOpen={isModulesModalOpen}
        modules={modules}
        activeModuleId={activeModuleId}
        highlightedItemId={highlightedItemId}
        config={templateConfig}
        onSelectModule={setActiveModuleId}
        onToggleItem={handleToggleItem}
        onResetProgress={handleResetProgress}
        onClose={() => setIsModulesModalOpen(false)}
      />

      <ResourceLibraryModal
        isOpen={isResourcesOpen}
        config={templateConfig}
        onClose={() => setIsResourcesOpen(false)}
      />

      <CourseCustomizerDrawer
        isOpen={isCustomizerOpen}
        config={templateConfig}
        modules={modules}
        onUpdateConfig={setTemplateConfig}
        onUpdateModules={setModules}
        onResetAll={handleResetTemplate}
        onOpenExport={() => setIsExportOpen(true)}
        onClose={() => setIsCustomizerOpen(false)}
      />

      <CanvasExportDrawer
        isOpen={isExportOpen}
        config={templateConfig}
        modules={modules}
        previewMode={resumePreviewMode}
        onChangePreviewMode={setResumePreviewMode}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
        onClose={() => setIsExportOpen(false)}
      />
    </div>
  );
}
