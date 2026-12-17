export interface ModuleRequirementItem {
  id: string;
  title: string;
  type: 'Reading' | 'Video' | 'Activity' | 'Discussion';
  duration: string;
  canvasPathSuffix: string;
  completed: boolean;
}

export interface CourseModule {
  id: number;
  indexLabel: string;
  title: string;
  subtitle: string;
  image: string;
  imageId: string;
  imageAlt: string;
  figureCaption: string;
  linkType: 'page' | 'module';
  pageId: string;
  items: ModuleRequirementItem[];
}

export interface ResourceItem {
  id: string;
  title: string;
  category: 'Literature' | 'Field Guides' | 'Data & Remote Sensing' | 'Course Reference';
  format: string;
  description: string;
  moduleRef: string;
}

export interface BrandColors {
  gold: string;
  black: string;
  white: string;
  silver: string;
}

export interface CourseTemplateConfig {
  courseId: string;
  courseCode: string;
  courseTitle: string;
  courseKicker: string;
  heroLead: string;
  heroImageId: string;
  heroImageUrl: string;
  heroImageAlt: string;
  heroCaption: string;
  modulesCtaLabel: string;
  homepagePageId: string;
  modulesPageId: string;
  resourceLibraryModuleId: string;
  progressHeading: string;
  progressInstruction: string;
  progressSteps: [string, string, string];
  resourceHeading: string;
  resourceDescription: string;
  resourceButtonLabel: string;
  modulesSectionHeading: string;
  modulesSectionMeta: string;
  footerLabel: string;
  colors: BrandColors;
}

export const HERO_IMAGE = '/src/assets/images/hero_fire_ecology_forest_1797476934098.jpg';
export const MODULE_1_IMAGE = '/src/assets/images/module_population_recovery_1797476935463.jpg';
export const MODULE_2_IMAGE = '/src/assets/images/module_fire_regimes_scar_1797476933377.jpg';
export const MODULE_3_IMAGE = '/src/assets/images/module_fire_evolution_cones_1797476936305.jpg';

export const DEFAULT_TEMPLATE_CONFIG: CourseTemplateConfig = {
  courseId: '332601',
  courseCode: 'FIRE 3326',
  courseTitle: 'Fire Ecology',
  courseKicker: 'Micro-Credential · Modules 1–3',
  heroLead:
    'Wildfire as a biophysical and ecological process—connecting fire science fundamentals, fire regime concepts and ecological dynamics, and plant ecophysiology and fire.',
  heroImageId: '1048291',
  heroImageUrl: HERO_IMAGE,
  heroImageAlt:
    'Low-intensity prescribed surface fire burning gently across pine needles beneath mature Western US ponderosa pines with a fire ecologist observing',
  heroCaption: 'Surface fire ecology in mature Western US ponderosa pine stands',
  modulesCtaLabel: 'Go to Modules',
  homepagePageId: 'course-homepage',
  modulesPageId: '',
  resourceLibraryModuleId: '401204',
  progressHeading: 'How Progress Tracking Works',
  progressInstruction:
    'Use the Continue Where You Left Off banner above to jump straight to your next required reading, video, or activity.',
  progressSteps: [
    'Complete required module items',
    'Canvas tracks progress automatically',
    'Resume anytime from this homepage',
  ],
  resourceHeading: 'Resource Library',
  resourceDescription:
    'Access peer-reviewed fire science literature, dendrochronology guides, remote sensing portals, and course reference sheets.',
  resourceButtonLabel: 'Open Resource Library',
  modulesSectionHeading: 'Course Modules',
  modulesSectionMeta: '3 Modules · Micro-Credential Sequence',
  footerLabel: 'FIRE 3326 Fire Ecology · Micro-Credential (Modules 1–3)',
  colors: {
    gold: '#F1B300',
    black: '#191919',
    white: '#FFFFFF',
    silver: '#808080',
  },
};

export const INITIAL_MODULES: CourseModule[] = [
  {
    id: 1,
    indexLabel: 'Module 01',
    title: 'Fire Science Fundamentals',
    subtitle:
      'Biophysical controls of wildfire, heat transfer, fuel structure, fire behavior, and environmental drivers across landscapes.',
    image: MODULE_1_IMAGE,
    imageId: '1048292',
    imageAlt:
      'Western mountain wildfire landscape showing fuels, standing snags, topography, and regenerating forest cover',
    figureCaption: 'Wildfire environment, fuels, and landscape topography',
    linkType: 'page',
    pageId: 'module-01-fire-science-fundamentals',
    items: [
      {
        id: 'm1-1',
        title: '1.1 Biophysical Controls & Combustion Fundamentals',
        type: 'Reading',
        duration: '15 min',
        canvasPathSuffix: '/pages/1-1-fire-science-fundamentals',
        completed: true,
      },
      {
        id: 'm1-2',
        title: '1.2 Fuels, Weather & Topography in Fire Behavior',
        type: 'Video',
        duration: '12 min',
        canvasPathSuffix: '/pages/1-2-fuels-weather-topography',
        completed: true,
      },
      {
        id: 'm1-3',
        title: '1.3 Fire Intensity, Energy Release & Measurement Lab',
        type: 'Activity',
        duration: '25 min',
        canvasPathSuffix: '/assignments/1-3-fire-behavior-lab',
        completed: true,
      },
    ],
  },
  {
    id: 2,
    indexLabel: 'Module 02',
    title: 'Fire Regime Concepts and Ecological Dynamics',
    subtitle:
      'Fire frequency, seasonality, severity, historical reconstruction via fire scars and remote sensing, and population recovery.',
    image: MODULE_2_IMAGE,
    imageId: '1048293',
    imageAlt:
      'Sanded ponderosa pine trunk cross-section showing annual tree growth rings and dark charcoal fire scars used in dendrochronology',
    figureCaption: 'Dendrochronology fire-scar cross-section',
    linkType: 'page',
    pageId: 'module-02-fire-regime-concepts',
    items: [
      {
        id: 'm2-1',
        title: '2.1 Characterizing Fire Regimes Across Ecosystems',
        type: 'Reading',
        duration: '18 min',
        canvasPathSuffix: '/pages/2-1-fire-regime-concepts',
        completed: true,
      },
      {
        id: 'm2-2',
        title: '2.2 Fire History Reconstruction: Tree Rings & Remote Sensing',
        type: 'Video',
        duration: '14 min',
        canvasPathSuffix: '/pages/2-2-fire-history-reconstruction',
        completed: false,
      },
      {
        id: 'm2-3',
        title: '2.3 Population Dynamics, Succession & Resilience Discussion',
        type: 'Discussion',
        duration: '20 min',
        canvasPathSuffix: '/discussion_topics/2-3-ecological-dynamics',
        completed: false,
      },
    ],
  },
  {
    id: 3,
    indexLabel: 'Module 03',
    title: 'Plant Ecophysiology and Fire',
    subtitle:
      'Mechanistic fire impacts on plant tissues and evolutionary adaptations including thick bark, protected buds, and serotinous cones.',
    image: MODULE_3_IMAGE,
    imageId: '1048294',
    imageAlt:
      'Heat-opened serotinous pine cones beside charred wood bark and a fresh green conifer seedling emerging from post-fire forest ash',
    figureCaption: 'Serotinous cone release and post-fire germination',
    linkType: 'page',
    pageId: 'module-03-plant-ecophysiology-and-fire',
    items: [
      {
        id: 'm3-1',
        title: '3.1 Thermal Heat Transfer & Vascular Tissue Injury',
        type: 'Reading',
        duration: '20 min',
        canvasPathSuffix: '/pages/3-1-plant-ecophysiology-heat',
        completed: false,
      },
      {
        id: 'm3-2',
        title: '3.2 Bark Insulation, Resprouting Buds & Serotiny Lab',
        type: 'Activity',
        duration: '25 min',
        canvasPathSuffix: '/assignments/3-2-plant-adaptations-lab',
        completed: false,
      },
      {
        id: 'm3-3',
        title: '3.3 Evolutionary Selection Under Changing Fire Regimes',
        type: 'Discussion',
        duration: '30 min',
        canvasPathSuffix: '/discussion_topics/3-3-evolutionary-fire-traits',
        completed: false,
      },
    ],
  },
];

export const RESOURCE_LIBRARY_ITEMS: ResourceItem[] = [
  {
    id: 'res-1',
    title: 'Fire Physics & Combustion Reference Guide',
    category: 'Course Reference',
    format: 'Study Guide',
    description:
      'Core heat transfer equations, fuel moisture relationships, and physical controls governing wildfire spread.',
    moduleRef: 'Module 01',
  },
  {
    id: 'res-2',
    title: 'Western US Fire Regime Synthesis Readings',
    category: 'Literature',
    format: 'PDF Collection',
    description:
      'Curated peer-reviewed literature on wildfire controls, altered fire intervals, and ecological dynamics.',
    moduleRef: 'Module 02',
  },
  {
    id: 'res-3',
    title: 'Dendrochronology & Fire Scar Analysis Guide',
    category: 'Field Guides',
    format: 'Lab Manual',
    description:
      'Reference protocol for reading cross-dated tree rings, charcoal sediment cores, and multi-century fire interval tables.',
    moduleRef: 'Module 02',
  },
  {
    id: 'res-4',
    title: 'MTBS & LANDFIRE Remote Sensing Datasets',
    category: 'Data & Remote Sensing',
    format: 'Dataset Portal',
    description:
      'Monitoring Trends in Burn Severity satellite rasters and vegetation departure layers for Western North America.',
    moduleRef: 'Module 02',
  },
  {
    id: 'res-5',
    title: 'Fire-Adapted Plant Ecophysiology & Trait Atlas',
    category: 'Field Guides',
    format: 'Visual Reference',
    description:
      'Comparative anatomy of bark thermal insulation, cambial protection, epicormic buds, and serotinous cones.',
    moduleRef: 'Module 03',
  },
  {
    id: 'res-6',
    title: 'FIRE 3326 Micro-Credential Syllabus & Citations',
    category: 'Course Reference',
    format: 'Course Document',
    description:
      'Completion requirements, APA/ESA scientific citation templates, and module pacing guide for Modules 1–3.',
    moduleRef: 'All Modules',
  },
];

export function buildCanvasImagePreviewSrc(courseId: string, imageId: string): string {
  const cid = courseId.trim() || '[courseid]';
  const imgId = imageId.trim() || '[imageid]';
  return `/courses/${cid}/files/${imgId}/preview`;
}

export function buildCanvasPageHref(
  courseId: string,
  pageId: string,
  fallbackSuffix: string
): string {
  const trimmed = pageId.trim();
  if (trimmed.startsWith('/') || trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  const cid = courseId.trim() || '[courseid]';
  if (!trimmed) {
    return `/courses/${cid}${fallbackSuffix}`;
  }
  return `/courses/${cid}/pages/${trimmed}`;
}

export function buildCanvasModuleAnchorHref(courseId: string, moduleId: string): string {
  const trimmed = moduleId.trim();
  if (trimmed.startsWith('/') || trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  const cid = courseId.trim() || '[courseid]';
  if (!trimmed) {
    return `/courses/${cid}/modules`;
  }
  return `/courses/${cid}/modules#${trimmed.replace(/^#/, '')}`;
}

export function buildCanvasModuleHref(courseId: string, mod: CourseModule): string {
  const trimmed = mod.pageId.trim();
  if (trimmed.startsWith('/') || trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  const cid = courseId.trim() || '[courseid]';
  if (!trimmed) {
    return `/courses/${cid}/modules#${mod.id}`;
  }
  if (mod.linkType === 'module') {
    return `/courses/${cid}/modules#${trimmed.replace(/^#/, '')}`;
  }
  return `/courses/${cid}/pages/${trimmed}`;
}
