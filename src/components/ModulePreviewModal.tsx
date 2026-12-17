import { Check, ExternalLink, RotateCcw, X } from 'lucide-react';
import {
  buildCanvasModuleHref,
  buildCanvasPageHref,
  CourseModule,
  CourseTemplateConfig,
} from '../data/courseData';

interface ModulePreviewModalProps {
  isOpen: boolean;
  modules: CourseModule[];
  activeModuleId: number | null;
  highlightedItemId: string | null;
  config: CourseTemplateConfig;
  onSelectModule: (moduleId: number | null) => void;
  onToggleItem: (moduleId: number, itemId: string) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export function ModulePreviewModal({
  isOpen,
  modules,
  activeModuleId,
  highlightedItemId,
  config,
  onSelectModule,
  onToggleItem,
  onResetProgress,
  onClose,
}: ModulePreviewModalProps) {
  if (!isOpen) return null;

  const visibleModules =
    activeModuleId !== null ? modules.filter((m) => m.id === activeModuleId) : modules;

  const totalItems = modules.reduce((acc, m) => acc + m.items.length, 0);
  const completedItems = modules.reduce(
    (acc, m) => acc + m.items.filter((i) => i.completed).length,
    0
  );
  const modulesDestination = buildCanvasPageHref(config.courseId, config.modulesPageId, '/modules');

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#191919]/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="module-preview-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white h-full flex flex-col border-l border-[#191919] overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-5 bg-[#191919] text-white border-b border-[#191919]">
          <div>
            <p className="text-xs font-mono text-[#CCCCCC]">
              Canvas Modules Simulation · {completedItems} of {totalItems} completed
            </p>
            <h2 id="module-preview-title" className="text-xl font-bold text-white mt-0.5">
              {activeModuleId !== null
                ? visibleModules[0]?.title || 'Course Modules'
                : 'All Course Modules'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modules panel"
            className="p-2.5 text-white hover:bg-[#333333] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Module Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 bg-[#F7F7F7] border-b border-[#191919]">
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => onSelectModule(null)}
              className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                activeModuleId === null
                  ? 'bg-[#191919] text-white'
                  : 'bg-white text-[#191919] border border-[#CCCCCC] hover:border-[#191919]'
              }`}
            >
              All Modules
            </button>
            {modules.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  activeModuleId === mod.id
                    ? 'bg-[#191919] text-white'
                    : 'bg-white text-[#191919] border border-[#CCCCCC] hover:border-[#191919]'
                }`}
              >
                {mod.indexLabel}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#595959] hover:text-[#191919] whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo
          </button>
        </div>

        {/* Interactive Instruction Notice */}
        <div className="px-6 py-3 bg-[#F1B300]/15 border-b border-[#E5E5E5] text-xs text-[#191919]">
          Check or uncheck required items below to test how the{' '}
          <strong className="font-semibold">Continue Where You Left Off</strong> banner updates on
          the homepage.
        </div>

        {/* Module Items List */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#191919]">
          {visibleModules.map((mod) => {
            const modCompleted = mod.items.filter((i) => i.completed).length;
            const modCanvasUrl = buildCanvasModuleHref(config.courseId, mod);

            return (
              <section key={mod.id} className="bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 bg-[#FAFAFA] border-b border-[#E5E5E5]">
                  <div>
                    <p className="text-xs font-mono text-[#595959]">
                      {mod.indexLabel} · {modCompleted}/{mod.items.length} required items
                    </p>
                    <h3 className="text-base font-bold text-[#191919] mt-0.5">{mod.title}</h3>
                  </div>
                  <span className="text-xs font-mono text-[#595959] truncate max-w-[260px]">
                    {modCanvasUrl}
                  </span>
                </div>

                <ul className="divide-y divide-[#E5E5E5]">
                  {mod.items.map((item) => {
                    const isHighlighted = highlightedItemId === item.id;
                    return (
                      <li
                        key={item.id}
                        className={`flex items-start justify-between gap-4 px-6 py-4 transition-colors ${
                          isHighlighted ? 'bg-[#F1B300]/15' : 'hover:bg-[#FAFAFA]'
                        }`}
                      >
                        <label className="flex items-start gap-3.5 flex-1 cursor-pointer">
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={item.completed}
                            onClick={() => onToggleItem(mod.id, item.id)}
                            className={`mt-0.5 w-5 h-5 shrink-0 flex items-center justify-center border transition-colors cursor-pointer ${
                              item.completed
                                ? 'bg-[#191919] border-[#191919] text-[#F1B300]'
                                : 'bg-white border-[#808080] hover:border-[#191919]'
                            }`}
                          >
                            {item.completed && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                          </button>
                          <div className="min-w-0">
                            <div
                              className={`text-sm font-semibold leading-snug ${
                                item.completed ? 'text-[#595959] line-through' : 'text-[#191919]'
                              }`}
                            >
                              {item.title}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-[#595959] mt-1">
                              <span>{item.type}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{item.duration}</span>
                              <span aria-hidden="true">·</span>
                              <span>{item.completed ? 'Completed' : 'Required'}</span>
                              {isHighlighted && !item.completed && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-semibold text-[#191919]">Up Next</span>
                                </>
                              )}
                            </div>
                          </div>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#F7F7F7] border-t border-[#191919]">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#595959] truncate">
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Canvas target: {modulesDestination}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-[#191919] text-white text-xs font-bold hover:bg-[#333333] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
