import { useMemo, useState } from 'react';
import {
  Archive,
  Check,
  Code2,
  Copy,
  Download,
  FileCode,
  Loader2,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { CourseModule, CourseTemplateConfig } from '../data/courseData';
import {
  ExportImageMode,
  generateCanvasHtml,
  generateCanvasThemeCss,
} from '../utils/canvasHtmlGenerator';
import { exportHomepageZip } from '../utils/zipExporter';
import { ResumePreviewMode } from './CanvasResumeWidget';

interface CanvasExportDrawerProps {
  isOpen: boolean;
  config: CourseTemplateConfig;
  modules: CourseModule[];
  previewMode: ResumePreviewMode;
  onChangePreviewMode: (mode: ResumePreviewMode) => void;
  onOpenCustomizer: () => void;
  onClose: () => void;
}

export function CanvasExportDrawer({
  isOpen,
  config,
  modules,
  previewMode,
  onChangePreviewMode,
  onOpenCustomizer,
  onClose,
}: CanvasExportDrawerProps) {
  const [copiedTarget, setCopiedTarget] = useState<'html' | 'css' | null>(null);
  const [isZipping, setIsZipping] = useState(false);
  const [zipStatus, setZipStatus] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'html' | 'css'>('html');
  const [imageMode, setImageMode] = useState<ExportImageMode>('canvas-file-id');

  const canvasHtml = useMemo(
    () => generateCanvasHtml(config, modules, imageMode),
    [config, modules, imageMode]
  );

  const canvasCss = useMemo(
    () => generateCanvasThemeCss(config, modules.length),
    [config, modules.length]
  );

  if (!isOpen) return null;

  const copyText = async (content: string, target: 'html' | 'css') => {
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = content;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedTarget(target);
    window.setTimeout(() => setCopiedTarget(null), 2200);
  };

  const handleDownloadCssFile = () => {
    const blob = new Blob([canvasCss], { type: 'text/css;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'canvas-homepage-theme.css';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const handleDownloadZip = async () => {
    if (isZipping) return;
    setIsZipping(true);
    setZipStatus(null);
    try {
      const result = await exportHomepageZip(config, modules, imageMode);
      if (result.missingImages.length > 0) {
        setZipStatus(
          `Downloaded ${result.fileName} with HTML, Theme CSS, and ${result.imageCount} images (${result.missingImages.length} skipped).`
        );
      } else {
        setZipStatus(
          `Downloaded ${result.fileName} with index.html, canvas-homepage-snippet.html, css/canvas-homepage-theme.css, and ${result.imageCount} images.`
        );
      }
    } catch {
      setZipStatus('Could not build the ZIP package. Please try again.');
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#191919]/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="canvas-export-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white h-full flex flex-col border-l border-[#191919] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-5 bg-[#191919] text-white border-b border-[#191919]">
          <div>
            <p className="text-xs font-mono text-[#CCCCCC]">
              Course ID: {config.courseId || '[courseid]'} · Canvas LMS Export
            </p>
            <h2 id="canvas-export-title" className="text-xl font-bold text-white mt-0.5">
              Export HTML, Theme CSS &amp; ZIP
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export drawer"
            className="p-2.5 text-white hover:bg-[#333333] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section Tabs & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 bg-[#F7F7F7] border-b border-[#191919]">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('html')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === 'html'
                  ? 'bg-[#191919] text-white'
                  : 'bg-white text-[#191919] border border-[#CCCCCC] hover:border-[#191919]'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              Page HTML
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('css')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === 'css'
                  ? 'bg-[#191919] text-white'
                  : 'bg-white text-[#191919] border border-[#CCCCCC] hover:border-[#191919]'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              Theme CSS
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCustomizer();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-white text-[#191919] border border-[#CCCCCC] hover:border-[#191919] whitespace-nowrap cursor-pointer transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Edit IDs &amp; Content
            </button>
          </div>

          <button
            type="button"
            onClick={handleDownloadZip}
            disabled={isZipping}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#F1B300] text-[#191919] border border-[#191919] hover:bg-[#dca300] disabled:opacity-60 whitespace-nowrap cursor-pointer"
          >
            {isZipping ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Archive className="w-3.5 h-3.5" />
            )}
            {isZipping ? 'Packaging…' : 'Download ZIP'}
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Image Src Format Switcher */}
          <section className="border border-[#191919] bg-white p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-[#191919]">Export Image Src Format</h3>
                <p className="text-xs text-[#595959] mt-0.5">
                  Canvas Preview uses{' '}
                  <code className="font-mono text-[#191919]">
                    /courses/[courseid]/files/[imageid]/preview
                  </code>
                  .
                </p>
              </div>
              <div className="inline-flex items-center border border-[#191919] bg-white">
                <button
                  type="button"
                  onClick={() => setImageMode('canvas-file-id')}
                  className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    imageMode === 'canvas-file-id'
                      ? 'bg-[#F1B300] text-[#191919]'
                      : 'bg-white text-[#191919] hover:bg-[#F5F5F5]'
                  }`}
                >
                  Canvas File IDs
                </button>
                <button
                  type="button"
                  onClick={() => setImageMode('relative')}
                  className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors border-l border-[#191919] ${
                    imageMode === 'relative'
                      ? 'bg-[#F1B300] text-[#191919]'
                      : 'bg-white text-[#191919] hover:bg-[#F5F5F5]'
                  }`}
                >
                  Relative images/
                </button>
              </div>
            </div>

            {zipStatus && (
              <p
                role="status"
                className="pt-3 border-t border-[#E5E5E5] text-xs font-medium text-[#191919]"
              >
                {zipStatus}
              </p>
            )}
          </section>

          {/* Resume Widget Mode Tester */}
          <section className="border border-[#191919] p-4 bg-[#FAFAFA]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-[#191919]">Resume Script State Preview</h3>
                <p className="text-xs text-[#595959] mt-0.5">
                  Tests the three states defined in your custom resume script inside{' '}
                  <code className="font-mono text-[#191919]">#canvas-resume-container</code>.
                </p>
              </div>
              <div className="flex items-center gap-1">
                {(
                  [
                    ['student', 'Student'],
                    ['instructor', 'Instructor'],
                    ['completed', 'Completed'],
                  ] as const
                ).map(([mode, label]) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onChangePreviewMode(mode)}
                    className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                      previewMode === mode
                        ? 'bg-[#191919] text-white'
                        : 'bg-white text-[#191919] border border-[#CCCCCC] hover:border-[#191919]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {activeTab === 'html' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5E5] pb-4">
                <p className="text-xs text-[#4A4A4A] leading-relaxed flex-1 min-w-[240px]">
                  <strong className="text-[#191919]">Clean Semantic HTML:</strong> Zero inline
                  styles—uses <code className="font-mono text-[#191919]">.fire-hp*</code> classes
                  and your configured Course ID, Page IDs, and Image Source IDs.
                </p>
                <button
                  type="button"
                  onClick={() => copyText(canvasHtml, 'html')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-white text-[#191919] border border-[#191919] hover:bg-[#F0F0F0] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedTarget === 'html' ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedTarget === 'html' ? 'Copied HTML' : 'Copy HTML'}
                </button>
              </div>

              <div className="border border-[#191919] bg-[#191919] text-[#F5F5F5]">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#333333] text-xs font-mono text-[#CCCCCC]">
                  <span>canvas-homepage-snippet.html</span>
                  <span>
                    {imageMode === 'canvas-file-id'
                      ? '/courses/[id]/files/[img]/preview'
                      : 'Relative images/ Paths'}
                  </span>
                </div>
                <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto max-h-[420px] whitespace-pre">
                  <code>{canvasHtml}</code>
                </pre>
              </div>
            </div>
          )}

          {activeTab === 'css' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5E5] pb-4">
                <p className="text-xs text-[#4A4A4A] leading-relaxed flex-1 min-w-[240px]">
                  <strong className="text-[#191919]">Canvas Theme Stylesheet:</strong> Upload or
                  append this CSS in Canvas Admin &rarr; Themes. Scoped to{' '}
                  <code className="font-mono text-[#191919]">.fire-hp*</code> with your customized
                  brand colors and module grid.
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleDownloadCssFile}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-white text-[#191919] border border-[#191919] hover:bg-[#F0F0F0] whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download CSS
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText(canvasCss, 'css')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-[#F1B300] text-[#191919] border border-[#191919] hover:bg-[#dca300] whitespace-nowrap cursor-pointer"
                  >
                    {copiedTarget === 'css' ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedTarget === 'css' ? 'Copied CSS' : 'Copy CSS'}
                  </button>
                </div>
              </div>

              <div className="border border-[#191919] bg-[#191919] text-[#F5F5F5]">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#333333] text-xs font-mono text-[#CCCCCC]">
                  <span>css/canvas-homepage-theme.css</span>
                  <span>Scoped .fire-hp* Theme CSS</span>
                </div>
                <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto max-h-[420px] whitespace-pre">
                  <code>{canvasCss}</code>
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
