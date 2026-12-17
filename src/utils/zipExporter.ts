import JSZip from 'jszip';
import {
  buildCanvasImagePreviewSrc,
  buildCanvasModuleAnchorHref,
  buildCanvasModuleHref,
  buildCanvasPageHref,
  CourseModule,
  CourseTemplateConfig,
} from '../data/courseData';
import {
  ExportImageMode,
  generateCanvasHtml,
  generateCanvasThemeCss,
  generateStandaloneHtml,
  getRelativeHeroImagePath,
  getRelativeImagePathForModule,
  THEME_CSS_RELATIVE_PATH,
} from './canvasHtmlGenerator';

export interface ZipExportResult {
  fileName: string;
  imageCount: number;
  missingImages: string[];
}

async function fetchImageBuffer(url: string): Promise<ArrayBuffer | null> {
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    return await response.arrayBuffer();
  } catch {
    return null;
  }
}

function slugifyFilePrefix(code: string, title: string): string {
  const combined = `${code} ${title}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return combined || 'canvas-course';
}

function buildReadme(
  config: CourseTemplateConfig,
  modules: CourseModule[],
  imageMode: ExportImageMode
): string {
  const heroCanvasSrc = buildCanvasImagePreviewSrc(config.courseId, config.heroImageId);
  const moduleLines = modules
    .map((mod, idx) => {
      const modHref = buildCanvasModuleHref(config.courseId, mod);
      const modImgSrc = buildCanvasImagePreviewSrc(config.courseId, mod.imageId);
      const relPath = getRelativeImagePathForModule(mod, idx);
      return `  - ${mod.indexLabel} (${mod.title})
      Link:         ${modHref}
      Canvas Image: ${modImgSrc}
      Local File:   ${relPath}`;
    })
    .join('\n');

  return `${config.courseCode} ${config.courseTitle} — Canvas Course Homepage Package
====================================================================

Included Files:
- ${THEME_CSS_RELATIVE_PATH}
    Scoped (.fire-hp*) Canvas Theme stylesheet for the Canvas Theme Editor.
- canvas-homepage-snippet.html
    Zero-inline-style HTML ready to paste into the Canvas Page HTML Editor (</>).
    Image src format: ${
      imageMode === 'canvas-file-id'
        ? '/courses/[courseid]/files/[imageid]/preview'
        : 'relative images/*.jpg paths'
    }
- index.html
    Standalone HTML page linked to ${THEME_CSS_RELATIVE_PATH}.
- images/
    Bundled image assets ready for local preview or uploading to Canvas Files.

Configured Canvas Paths (Course ID: ${config.courseId || '[courseid]'}):
- Course Homepage:  ${buildCanvasPageHref(config.courseId, config.homepagePageId, '')}
- Canvas Modules:   ${buildCanvasPageHref(config.courseId, config.modulesPageId, '/modules')}
- Resource Library: ${buildCanvasModuleAnchorHref(config.courseId, config.resourceLibraryModuleId)}
- Hero Image Src:   ${heroCanvasSrc}

Modules:
${moduleLines}

How to Deploy in Canvas:
1. Theme CSS:
   Upload or append ${THEME_CSS_RELATIVE_PATH} in Canvas Admin -> Themes.
2. Images:
   Upload the files inside images/ to Canvas Course Files, then confirm each
   file's numeric ID matches /courses/${config.courseId || '[courseid]'}/files/[imageid]/preview.
3. Page HTML:
   Open your Canvas homepage, click Edit -> HTML Editor (</>), and paste
   canvas-homepage-snippet.html. Your Canvas Theme resume script automatically
   populates <div id="canvas-resume-container"></div>.
`;
}

export async function exportHomepageZip(
  config: CourseTemplateConfig,
  modules: CourseModule[],
  imageMode: ExportImageMode = 'canvas-file-id'
): Promise<ZipExportResult> {
  const zip = new JSZip();

  const standaloneHtml = generateStandaloneHtml(config, modules, imageMode);
  const canvasSnippetHtml = generateCanvasHtml(config, modules, imageMode);
  const themeCss = `body.fire-hp-standalone-body {\n  margin: 0;\n  padding: 0;\n  width: 100%;\n  background-color: ${config.colors.white};\n}\n\n${generateCanvasThemeCss(config, modules.length)}`;

  zip.file('index.html', standaloneHtml);
  zip.file('canvas-homepage-snippet.html', canvasSnippetHtml);
  zip.file(THEME_CSS_RELATIVE_PATH, themeCss);
  zip.file('README.txt', buildReadme(config, modules, imageMode));

  const imageSources: Array<{ sourceUrl: string; relativePath: string }> = [
    { sourceUrl: config.heroImageUrl, relativePath: getRelativeHeroImagePath() },
    ...modules.map((mod, idx) => ({
      sourceUrl: mod.image,
      relativePath: getRelativeImagePathForModule(mod, idx),
    })),
  ];

  const missingImages: string[] = [];
  let imageCount = 0;

  await Promise.all(
    imageSources.map(async ({ sourceUrl, relativePath }) => {
      if (!sourceUrl) {
        missingImages.push(relativePath);
        return;
      }
      const buffer = await fetchImageBuffer(sourceUrl);
      if (buffer) {
        zip.file(relativePath, buffer);
        imageCount++;
      } else {
        missingImages.push(relativePath);
      }
    })
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  const fileName = `${slugifyFilePrefix(config.courseCode, config.courseTitle)}-canvas-homepage.zip`;
  const objectUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);

  return { fileName, imageCount, missingImages };
}
