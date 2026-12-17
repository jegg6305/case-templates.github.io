import { CourseModule, ModuleRequirementItem } from '../data/courseData';

export type ResumePreviewMode = 'student' | 'instructor' | 'completed';

interface CanvasResumeWidgetProps {
  modules: CourseModule[];
  previewMode: ResumePreviewMode;
  onActionClick: (moduleId: number | null, itemId: string | null) => void;
}

/**
 * Renders the exact #canvas-resume-container widget structure generated at runtime
 * by the institution's Canvas custom JavaScript (cape_config-resume-button_0214533a.js).
 */
export function CanvasResumeWidget({
  modules,
  previewMode,
  onActionClick,
}: CanvasResumeWidgetProps) {
  let totalRequired = 0;
  let completedRequired = 0;
  let nextItem: ModuleRequirementItem | null = null;
  let nextModuleId: number | null = null;
  let currentModuleName = '';

  for (const mod of modules) {
    for (const item of mod.items) {
      totalRequired++;
      if (item.completed) {
        completedRequired++;
      } else if (!nextItem) {
        nextItem = item;
        nextModuleId = mod.id;
        currentModuleName = `${mod.indexLabel}: ${mod.title}`;
      }
    }
  }

  let badge = '';
  let title = '';
  let subtitle: string | null = null;
  let completed = completedRequired;
  let showProgress = true;
  let buttonText = '';
  let isPreview = false;
  let targetModuleId: number | null = null;
  let targetItemId: string | null = null;

  if (previewMode === 'instructor') {
    badge = 'INSTRUCTOR / ADMIN PREVIEW';
    title = 'Continue Where You Left Off Widget Active';
    subtitle = `Tracking ${totalRequired} required module item${totalRequired === 1 ? '' : 's'} for enrolled students.`;
    completed = 0;
    showProgress = totalRequired > 0;
    buttonText = 'View Modules ➜';
    isPreview = true;
    targetModuleId = null;
    targetItemId = null;
  } else if (previewMode === 'completed' || (totalRequired > 0 && completedRequired >= totalRequired)) {
    badge = 'COURSE PROGRESS';
    title = 'All Caught Up!';
    subtitle = 'You have completed every required module item in this course.';
    completed = totalRequired;
    showProgress = true;
    buttonText = 'Review Modules ➜';
    isPreview = false;
    targetModuleId = null;
    targetItemId = null;
  } else if (nextItem) {
    badge = `UP NEXT • ${currentModuleName}`;
    title = nextItem.title;
    subtitle = null;
    completed = completedRequired;
    showProgress = true;
    buttonText = 'Continue Where You Left Off ➜';
    isPreview = false;
    targetModuleId = nextModuleId;
    targetItemId = nextItem.id;
  }

  const percent = totalRequired > 0 ? Math.round((completed / totalRequired) * 100) : 0;

  return (
    <div id="canvas-resume-container" className="w-full">
      {/* Mirrors cape_config-resume-button_0214533a.js buildBannerHtml output */}
      <div className="bg-white border border-[#808080] border-l-[6px] border-l-[#F1B300] px-5 py-4 sm:px-6 sm:py-5 shadow-[0_2px_6px_rgba(25,25,25,0.08)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex-1 min-w-[240px]">
            <div className="text-[11px] uppercase tracking-[0.7px] text-[#595959] font-bold">
              {badge}
            </div>
            <div className="text-[18px] font-bold text-[#191919] mt-0.5 leading-snug">
              {title}
            </div>
            {subtitle && (
              <div className="text-[13px] text-[#595959] mt-1">
                {subtitle}
              </div>
            )}
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onActionClick(targetModuleId, targetItemId)}
              className={`inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold border border-[#191919] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                isPreview
                  ? 'bg-[#191919] text-white hover:bg-[#333333]'
                  : 'bg-[#F1B300] text-[#191919] hover:bg-[#dca300]'
              }`}
            >
              {buttonText}
            </button>
          </div>
        </div>

        {showProgress && (
          <div className="mt-3.5 w-full">
            <div className="flex items-center justify-between text-xs font-semibold text-[#595959] mb-1.5">
              <span className="tabular-nums">
                Course Progress: {completed} of {totalRequired} required items completed
              </span>
              <span className="text-[#191919] font-bold tabular-nums">{percent}%</span>
            </div>
            <div
              className="w-full h-2 bg-[#E6E6E6] overflow-hidden"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Course completion progress"
            >
              <div
                className="h-full bg-[#F1B300] transition-all duration-300 ease-out"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
