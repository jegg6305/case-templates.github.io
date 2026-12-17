import { ChangeEvent, useState } from 'react';
import {
  ArrowRight,
  ImagePlus,
  Layers,
  Palette,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import {
  buildCanvasImagePreviewSrc,
  buildCanvasModuleAnchorHref,
  buildCanvasModuleHref,
  buildCanvasPageHref,
  CourseModule,
  CourseTemplateConfig,
  MODULE_1_IMAGE,
} from '../data/courseData';

interface CourseCustomizerDrawerProps {
  isOpen: boolean;
  config: CourseTemplateConfig;
  modules: CourseModule[];
  onUpdateConfig: (next: CourseTemplateConfig) => void;
  onUpdateModules: (next: CourseModule[]) => void;
  onResetAll: () => void;
  onOpenExport: () => void;
  onClose: () => void;
}

export function CourseCustomizerDrawer({
  isOpen,
  config,
  modules,
  onUpdateConfig,
  onUpdateModules,
  onResetAll,
  onOpenExport,
  onClose,
}: CourseCustomizerDrawerProps) {
  const [activeTab, setActiveTab] = useState<'ids' | 'modules' | 'blocks'>('ids');

  if (!isOpen) return null;

  const updateField = <K extends keyof CourseTemplateConfig>(
    key: K,
    value: CourseTemplateConfig[K]
  ) => {
    onUpdateConfig({ ...config, [key]: value });
  };

  const updateColor = (key: keyof CourseTemplateConfig['colors'], value: string) => {
    onUpdateConfig({
      ...config,
      colors: { ...config.colors, [key]: value },
    });
  };

  const updateStep = (index: 0 | 1 | 2, value: string) => {
    const nextSteps: [string, string, string] = [...config.progressSteps];
    nextSteps[index] = value;
    updateField('progressSteps', nextSteps);
  };

  const updateModule = (moduleId: number, patch: Partial<CourseModule>) => {
    onUpdateModules(
      modules.map((mod) => (mod.id === moduleId ? { ...mod, ...patch } : mod))
    );
  };

  const handleAddModule = () => {
    const nextNumber = modules.length + 1;
    const padded = String(nextNumber).padStart(2, '0');
    const maxId = modules.reduce((acc, m) => Math.max(acc, m.id), 0);
    const newMod: CourseModule = {
      id: maxId + 1,
      indexLabel: `Module ${padded}`,
      title: `New Module ${padded}`,
      subtitle: 'Add a concise 1–2 sentence overview of the concepts covered in this module.',
      image: MODULE_1_IMAGE,
      imageId: `104829${nextNumber + 1}`,
      imageAlt: `Course module ${padded} visual`,
      figureCaption: `Module ${padded} cover image`,
      linkType: 'page',
      pageId: `module-${padded}`,
      items: [
        {
          id: `m${maxId + 1}-1`,
          title: `${nextNumber}.1 Required Reading`,
          type: 'Reading',
          duration: '15 min',
          canvasPathSuffix: `/pages/${nextNumber}-1-reading`,
          completed: false,
        },
        {
          id: `m${maxId + 1}-2`,
          title: `${nextNumber}.2 Module Activity`,
          type: 'Activity',
          duration: '20 min',
          canvasPathSuffix: `/assignments/${nextNumber}-2-activity`,
          completed: false,
        },
      ],
    };
    const nextModules = [...modules, newMod];
    onUpdateModules(nextModules);
    onUpdateConfig({
      ...config,
      modulesSectionMeta: `${nextModules.length} Modules · Course Sequence`,
    });
  };

  const handleRemoveModule = (moduleId: number) => {
    if (modules.length <= 1) return;
    const nextModules = modules.filter((m) => m.id !== moduleId);
    onUpdateModules(nextModules);
    onUpdateConfig({
      ...config,
      modulesSectionMeta: `${nextModules.length} Modules · Course Sequence`,
    });
  };

  const handleLocalImageUpload = (
    e: ChangeEvent<HTMLInputElement>,
    onLoaded: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoaded(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <aside
      className="fixed top-0 right-0 bottom-0 z-40 w-full max-w-2xl bg-white h-full flex flex-col border-l-2 border-[#191919] shadow-[-8px_0_28px_rgba(25,25,25,0.18)] overflow-hidden"
      role="complementary"
      aria-labelledby="customizer-title"
    >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-5 bg-[#191919] text-white border-b border-[#191919]">
          <div>
            <p className="text-xs font-mono text-[#CCCCCC]">Reusable Canvas Homepage Template</p>
            <h2 id="customizer-title" className="text-xl font-bold text-white mt-0.5">
              Course Template Customizer
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customizer"
            className="p-2.5 text-white hover:bg-[#333333] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 bg-[#F7F7F7] border-b border-[#191919]">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('ids')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === 'ids'
                  ? 'bg-[#191919] text-white'
                  : 'bg-white text-[#191919] border border-[#CCCCCC] hover:border-[#191919]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Course &amp; IDs
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('modules')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === 'modules'
                  ? 'bg-[#191919] text-white'
                  : 'bg-white text-[#191919] border border-[#CCCCCC] hover:border-[#191919]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Modules ({modules.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('blocks')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === 'blocks'
                  ? 'bg-[#191919] text-white'
                  : 'bg-white text-[#191919] border border-[#CCCCCC] hover:border-[#191919]'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              Blocks &amp; Colors
            </button>
          </div>

          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#595959] hover:text-[#191919] whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Template
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'ids' && (
            <>
              {/* Canvas IDs Section */}
              <section className="border border-[#191919] p-4 bg-[#FAFAFA] space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-[#191919]">
                    Canvas Course ID, Image Source ID &amp; Page IDs
                  </h3>
                  <p className="text-xs text-[#595959] mt-0.5">
                    Exported images automatically use{' '}
                    <code className="font-mono text-[#191919]">
                      /courses/[courseid]/files/[imageid]/preview
                    </code>
                    .
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cust-course-id"
                      className="block text-xs font-bold text-[#191919] mb-1"
                    >
                      Canvas Course ID
                    </label>
                    <input
                      id="cust-course-id"
                      type="text"
                      value={config.courseId}
                      onChange={(e) => updateField('courseId', e.target.value)}
                      placeholder="e.g. 332601"
                      className="w-full px-3 py-2 text-sm font-mono border border-[#191919] bg-white text-[#191919]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cust-hero-image-id"
                      className="block text-xs font-bold text-[#191919] mb-1"
                    >
                      Hero Image Source ID
                    </label>
                    <input
                      id="cust-hero-image-id"
                      type="text"
                      value={config.heroImageId}
                      onChange={(e) => updateField('heroImageId', e.target.value)}
                      placeholder="e.g. 1048291"
                      className="w-full px-3 py-2 text-sm font-mono border border-[#191919] bg-white text-[#191919]"
                    />
                  </div>
                </div>

                <div className="text-[11px] font-mono text-[#4A4A4A] bg-white border border-[#E5E5E5] px-3 py-2 break-all">
                  Exported Hero Img Src:{' '}
                  <strong className="text-[#191919]">
                    {buildCanvasImagePreviewSrc(config.courseId, config.heroImageId)}
                  </strong>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div>
                    <label
                      htmlFor="cust-home-page-id"
                      className="block text-xs font-bold text-[#191919] mb-1"
                    >
                      Homepage Page ID
                    </label>
                    <input
                      id="cust-home-page-id"
                      type="text"
                      value={config.homepagePageId}
                      onChange={(e) => updateField('homepagePageId', e.target.value)}
                      placeholder="blank = course root"
                      className="w-full px-2.5 py-2 text-xs font-mono border border-[#808080] focus:border-[#191919] bg-white text-[#191919]"
                    />
                    <p className="text-[11px] font-mono text-[#595959] mt-1 truncate">
                      {buildCanvasPageHref(config.courseId, config.homepagePageId, '')}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="cust-resource-module-id"
                      className="block text-xs font-bold text-[#191919] mb-1"
                    >
                      Resource Library Module ID
                    </label>
                    <input
                      id="cust-resource-module-id"
                      type="text"
                      value={config.resourceLibraryModuleId}
                      onChange={(e) => updateField('resourceLibraryModuleId', e.target.value)}
                      placeholder="e.g. 401204"
                      className="w-full px-2.5 py-2 text-xs font-mono border border-[#808080] focus:border-[#191919] bg-white text-[#191919]"
                    />
                    <p className="text-[11px] font-mono text-[#595959] mt-1 truncate">
                      {buildCanvasModuleAnchorHref(config.courseId, config.resourceLibraryModuleId)}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="cust-modules-page-id"
                      className="block text-xs font-bold text-[#191919] mb-1"
                    >
                      Modules Page ID (opt.)
                    </label>
                    <input
                      id="cust-modules-page-id"
                      type="text"
                      value={config.modulesPageId}
                      onChange={(e) => updateField('modulesPageId', e.target.value)}
                      placeholder="blank = /modules"
                      className="w-full px-2.5 py-2 text-xs font-mono border border-[#808080] focus:border-[#191919] bg-white text-[#191919]"
                    />
                    <p className="text-[11px] font-mono text-[#595959] mt-1 truncate">
                      {buildCanvasPageHref(config.courseId, config.modulesPageId, '/modules')}
                    </p>
                  </div>
                </div>
              </section>

              {/* Hero Identity & Copy */}
              <section className="space-y-4">
                <h3 className="text-sm font-bold text-[#191919] border-b border-[#E5E5E5] pb-2">
                  Course Identity &amp; Hero Block
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cust-course-code"
                      className="block text-xs font-bold text-[#191919] mb-1"
                    >
                      Course Code
                    </label>
                    <input
                      id="cust-course-code"
                      type="text"
                      value={config.courseCode}
                      onChange={(e) => updateField('courseCode', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-[#808080] focus:border-[#191919] bg-white text-[#191919]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cust-course-title"
                      className="block text-xs font-bold text-[#191919] mb-1"
                    >
                      Course Title
                    </label>
                    <input
                      id="cust-course-title"
                      type="text"
                      value={config.courseTitle}
                      onChange={(e) => updateField('courseTitle', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-[#808080] focus:border-[#191919] bg-white text-[#191919]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cust-course-kicker"
                      className="block text-xs font-bold text-[#191919] mb-1"
                    >
                      Subtitle / Credential Kicker
                    </label>
                    <input
                      id="cust-course-kicker"
                      type="text"
                      value={config.courseKicker}
                      onChange={(e) => updateField('courseKicker', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-[#808080] focus:border-[#191919] bg-white text-[#191919]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cust-modules-cta"
                      className="block text-xs font-bold text-[#191919] mb-1"
                    >
                      Primary Hero Button Label
                    </label>
                    <input
                      id="cust-modules-cta"
                      type="text"
                      value={config.modulesCtaLabel}
                      onChange={(e) => updateField('modulesCtaLabel', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-[#808080] focus:border-[#191919] bg-white text-[#191919]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cust-hero-lead"
                    className="block text-xs font-bold text-[#191919] mb-1"
                  >
                    Hero Summary (1–2 sentences)
                  </label>
                  <textarea
                    id="cust-hero-lead"
                    rows={3}
                    value={config.heroLead}
                    onChange={(e) => updateField('heroLead', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#808080] focus:border-[#191919] bg-white text-[#191919]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cust-hero-caption"
                      className="block text-xs font-bold text-[#191919] mb-1"
                    >
                      Hero Photo Caption
                    </label>
                    <input
                      id="cust-hero-caption"
                      type="text"
                      value={config.heroCaption}
                      onChange={(e) => updateField('heroCaption', e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-[#808080] focus:border-[#191919] bg-white text-[#191919]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cust-hero-alt"
                      className="block text-xs font-bold text-[#191919] mb-1"
                    >
                      Hero Photo Alt Text
                    </label>
                    <input
                      id="cust-hero-alt"
                      type="text"
                      value={config.heroImageAlt}
                      onChange={(e) => updateField('heroImageAlt', e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-[#808080] focus:border-[#191919] bg-white text-[#191919]"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-[#595959]">
                    Optional: upload a local image to preview in the hero block.
                  </span>
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-white text-[#191919] border border-[#191919] hover:bg-[#F5F5F5] cursor-pointer whitespace-nowrap">
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>Preview Local Hero Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) =>
                        handleLocalImageUpload(e, (dataUrl) =>
                          updateField('heroImageUrl', dataUrl)
                        )
                      }
                    />
                  </label>
                </div>
              </section>
            </>
          )}

          {activeTab === 'modules' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-[#191919]">
                    Course Modules, Page IDs &amp; Image Source IDs
                  </h3>
                  <p className="text-xs text-[#595959] mt-0.5">
                    Add, edit, or remove modules for any course structure.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddModule}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F1B300] text-[#191919] text-xs font-bold border border-[#191919] hover:bg-[#dca300] whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Module
                </button>
              </div>

              {modules.map((mod) => (
                <section
                  key={mod.id}
                  className="border border-[#191919] bg-white p-4 space-y-3.5"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-[#E5E5E5] pb-2.5">
                    <span className="text-xs font-mono font-bold text-[#191919]">
                      {mod.indexLabel} — {mod.title || 'Untitled Module'}
                    </span>
                    <div className="flex items-center gap-2">
                      <label className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-[#F7F7F7] text-[#191919] border border-[#CCCCCC] hover:border-[#191919] cursor-pointer whitespace-nowrap">
                        <ImagePlus className="w-3 h-3" />
                        <span>Preview Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) =>
                            handleLocalImageUpload(e, (dataUrl) =>
                              updateModule(mod.id, { image: dataUrl })
                            )
                          }
                        />
                      </label>
                      {modules.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveModule(mod.id)}
                          aria-label={`Remove ${mod.indexLabel}`}
                          className="p-1.5 text-[#595959] hover:text-[#191919] border border-transparent hover:border-[#CCCCCC] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#191919] mb-1">
                        Label
                      </label>
                      <input
                        type="text"
                        value={mod.indexLabel}
                        onChange={(e) => updateModule(mod.id, { indexLabel: e.target.value })}
                        className="w-full px-2.5 py-1.5 text-xs font-mono border border-[#808080] focus:border-[#191919]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#191919] mb-1">
                        Module Title
                      </label>
                      <input
                        type="text"
                        value={mod.title}
                        onChange={(e) => updateModule(mod.id, { title: e.target.value })}
                        className="w-full px-2.5 py-1.5 text-xs border border-[#808080] focus:border-[#191919]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#191919] mb-1">
                      Short Description
                    </label>
                    <textarea
                      rows={2}
                      value={mod.subtitle}
                      onChange={(e) => updateModule(mod.id, { subtitle: e.target.value })}
                      className="w-full px-2.5 py-1.5 text-xs border border-[#808080] focus:border-[#191919]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#FAFAFA] p-3 border border-[#E5E5E5]">
                    <div>
                      <label className="block text-xs font-bold text-[#191919] mb-1">
                        Image Source ID
                      </label>
                      <input
                        type="text"
                        value={mod.imageId}
                        onChange={(e) => updateModule(mod.id, { imageId: e.target.value })}
                        placeholder="e.g. 1048292"
                        className="w-full px-2.5 py-1.5 text-xs font-mono border border-[#191919] bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#191919] mb-1">
                        Link Type
                      </label>
                      <select
                        value={mod.linkType}
                        onChange={(e) =>
                          updateModule(mod.id, {
                            linkType: e.target.value as 'page' | 'module',
                          })
                        }
                        className="w-full px-2.5 py-1.5 text-xs border border-[#808080] bg-white text-[#191919]"
                      >
                        <option value="page">Canvas Page ID</option>
                        <option value="module">Module Anchor ID</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#191919] mb-1">
                        {mod.linkType === 'page' ? 'Page ID / Slug' : 'Module ID'}
                      </label>
                      <input
                        type="text"
                        value={mod.pageId}
                        onChange={(e) => updateModule(mod.id, { pageId: e.target.value })}
                        placeholder={mod.linkType === 'page' ? 'e.g. module-01' : 'e.g. 1'}
                        className="w-full px-2.5 py-1.5 text-xs font-mono border border-[#191919] bg-white"
                      />
                    </div>
                    <div className="sm:col-span-3 text-[11px] font-mono text-[#595959] space-y-0.5 pt-1">
                      <div className="truncate">
                        Img:{' '}
                        <span className="text-[#191919]">
                          {buildCanvasImagePreviewSrc(config.courseId, mod.imageId)}
                        </span>
                      </div>
                      <div className="truncate">
                        Link:{' '}
                        <span className="text-[#191919]">
                          {buildCanvasModuleHref(config.courseId, mod)}
                        </span>
                      </div>
                    </div>
                  </div>
                </section>
              ))}
            </div>
          )}

          {activeTab === 'blocks' && (
            <div className="space-y-6">
              {/* Brand Colors */}
              <section className="border border-[#191919] p-4 bg-[#FAFAFA] space-y-3">
                <h3 className="text-sm font-bold text-[#191919]">Brand Palette</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(
                    [
                      ['gold', 'Accent / Gold'],
                      ['black', 'Dark / Black'],
                      ['white', 'Canvas / White'],
                      ['silver', 'Muted / Silver'],
                    ] as const
                  ).map(([key, label]) => (
                    <div key={key}>
                      <label className="block text-[11px] font-bold text-[#191919] mb-1">
                        {label}
                      </label>
                      <div className="flex items-center border border-[#808080] bg-white">
                        <input
                          type="color"
                          value={config.colors[key]}
                          onChange={(e) => updateColor(key, e.target.value)}
                          aria-label={label}
                          className="w-8 h-8 p-0.5 border-0 bg-transparent cursor-pointer shrink-0"
                        />
                        <input
                          type="text"
                          value={config.colors[key]}
                          onChange={(e) => updateColor(key, e.target.value)}
                          className="w-full px-2 py-1 text-xs font-mono text-[#191919] focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Progress Tracking Block */}
              <section className="space-y-3">
                <h3 className="text-sm font-bold text-[#191919] border-b border-[#E5E5E5] pb-2">
                  Progress Tracking Block
                </h3>
                <div>
                  <label className="block text-xs font-bold text-[#191919] mb-1">Heading</label>
                  <input
                    type="text"
                    value={config.progressHeading}
                    onChange={(e) => updateField('progressHeading', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#808080] focus:border-[#191919]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#191919] mb-1">
                    Instruction Text
                  </label>
                  <textarea
                    rows={2}
                    value={config.progressInstruction}
                    onChange={(e) => updateField('progressInstruction', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#808080] focus:border-[#191919]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {([0, 1, 2] as const).map((idx) => (
                    <div key={idx}>
                      <label className="block text-xs font-bold text-[#191919] mb-1">
                        Step 0{idx + 1}
                      </label>
                      <input
                        type="text"
                        value={config.progressSteps[idx]}
                        onChange={(e) => updateStep(idx, e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs border border-[#808080] focus:border-[#191919]"
                      />
                    </div>
                  ))}
                </div>
              </section>

              {/* Resource Library & Footer Block */}
              <section className="space-y-3">
                <h3 className="text-sm font-bold text-[#191919] border-b border-[#E5E5E5] pb-2">
                  Resource Library, Modules Header &amp; Footer
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#191919] mb-1">
                      Resource Block Heading
                    </label>
                    <input
                      type="text"
                      value={config.resourceHeading}
                      onChange={(e) => updateField('resourceHeading', e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-[#808080] focus:border-[#191919]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#191919] mb-1">
                      Resource Button Label
                    </label>
                    <input
                      type="text"
                      value={config.resourceButtonLabel}
                      onChange={(e) => updateField('resourceButtonLabel', e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-[#808080] focus:border-[#191919]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#191919] mb-1">
                    Resource Description
                  </label>
                  <textarea
                    rows={2}
                    value={config.resourceDescription}
                    onChange={(e) => updateField('resourceDescription', e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#808080] focus:border-[#191919]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#191919] mb-1">
                      Modules Bar Heading
                    </label>
                    <input
                      type="text"
                      value={config.modulesSectionHeading}
                      onChange={(e) => updateField('modulesSectionHeading', e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-[#808080] focus:border-[#191919]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#191919] mb-1">
                      Modules Bar Subtitle
                    </label>
                    <input
                      type="text"
                      value={config.modulesSectionMeta}
                      onChange={(e) => updateField('modulesSectionMeta', e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-[#808080] focus:border-[#191919]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#191919] mb-1">
                    Footer Course Label
                  </label>
                  <input
                    type="text"
                    value={config.footerLabel}
                    onChange={(e) => updateField('footerLabel', e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#808080] focus:border-[#191919]"
                  />
                </div>
              </section>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#F7F7F7] border-t border-[#191919]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 bg-white text-[#191919] text-xs font-semibold border border-[#191919] hover:bg-[#EFEFEF] whitespace-nowrap cursor-pointer"
          >
            Close Customizer
          </button>
          <button
            type="button"
            onClick={onOpenExport}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F1B300] text-[#191919] text-xs font-bold border border-[#191919] hover:bg-[#dca300] whitespace-nowrap cursor-pointer"
          >
            <span>Export Canvas HTML &amp; ZIP</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
    </aside>
  );
}
