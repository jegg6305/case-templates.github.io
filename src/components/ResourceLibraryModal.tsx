import { useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import {
  buildCanvasModuleAnchorHref,
  CourseTemplateConfig,
  RESOURCE_LIBRARY_ITEMS,
  ResourceItem,
} from '../data/courseData';

interface ResourceLibraryModalProps {
  isOpen: boolean;
  config: CourseTemplateConfig;
  onClose: () => void;
}

const CATEGORIES: Array<'All' | ResourceItem['category']> = [
  'All',
  'Literature',
  'Field Guides',
  'Data & Remote Sensing',
  'Course Reference',
];

export function ResourceLibraryModal({ isOpen, config, onClose }: ResourceLibraryModalProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<'All' | ResourceItem['category']>('All');

  if (!isOpen) return null;

  const filteredItems =
    selectedCategory === 'All'
      ? RESOURCE_LIBRARY_ITEMS
      : RESOURCE_LIBRARY_ITEMS.filter((item) => item.category === selectedCategory);

  const resourceDestination = buildCanvasModuleAnchorHref(
    config.courseId,
    config.resourceLibraryModuleId
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#191919]/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resource-library-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white h-full flex flex-col border-l border-[#191919] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-5 bg-[#191919] text-white border-b border-[#191919]">
          <div>
            <p className="text-xs font-mono text-[#CCCCCC]">
              {config.courseCode || 'Course'} · Curated Reference
            </p>
            <h2 id="resource-library-title" className="text-xl font-bold text-white mt-0.5">
              {config.resourceHeading || 'Resource Library'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resource library"
            className="p-2.5 text-white hover:bg-[#333333] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap items-center gap-1.5 px-6 py-3.5 bg-[#F7F7F7] border-b border-[#191919]">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                selectedCategory === category
                  ? 'bg-[#F1B300] text-[#191919] border border-[#191919]'
                  : 'bg-white text-[#191919] border border-[#CCCCCC] hover:border-[#191919]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Resources List */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#E5E5E5]">
          {filteredItems.map((resource) => (
            <article key={resource.id} className="px-6 py-5 hover:bg-[#FAFAFA] transition-colors">
              <div className="flex items-center gap-2 text-xs text-[#595959] font-medium">
                <span>{resource.category}</span>
                <span aria-hidden="true">·</span>
                <span>{resource.format}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{resource.moduleRef}</span>
              </div>
              <h3 className="text-base font-bold text-[#191919] mt-1.5 flex items-center gap-2">
                <span aria-hidden="true" className="text-base text-[#595959] leading-none shrink-0">
                  &#128366;
                </span>
                <span>{resource.title}</span>
              </h3>
              <p className="text-sm text-[#4A4A4A] leading-relaxed mt-1.5">
                {resource.description}
              </p>
            </article>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#F7F7F7] border-t border-[#191919]">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#595959] truncate">
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Canvas destination: {resourceDestination}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-[#191919] text-white text-xs font-bold hover:bg-[#333333] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
