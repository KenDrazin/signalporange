const STORAGE_KEY = "aiLiteracy.progress";

export interface ModuleProgress {
  completed: boolean;
  completedAt: string | null;
}

export interface SectionProgress {
  [key: string]: boolean;
}

export interface AILiteracyProgress {
  startedAt: string | null;
  completedAt: string | null;
  modules: {
    [moduleId: string]: ModuleProgress;
  };
  sections: SectionProgress;
}

const defaultProgress: AILiteracyProgress = {
  startedAt: null,
  completedAt: null,
  modules: {},
  sections: {},
};

export function getProgress(): AILiteracyProgress {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error("Failed to parse progress from localStorage", e);
  }
  return { ...defaultProgress };
}

export function saveProgress(progress: AILiteracyProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error("Failed to save progress to localStorage", e);
  }
}

export function startProgram(): AILiteracyProgress {
  const progress = getProgress();
  if (!progress.startedAt) {
    progress.startedAt = new Date().toISOString();
    saveProgress(progress);
  }
  return progress;
}

export function markSectionComplete(moduleId: number, sectionIndex: number): AILiteracyProgress {
  const progress = getProgress();
  if (!progress.startedAt) {
    progress.startedAt = new Date().toISOString();
  }
  progress.sections[`${moduleId}:${sectionIndex}`] = true;
  saveProgress(progress);
  return progress;
}

export function markSectionIncomplete(moduleId: number, sectionIndex: number): AILiteracyProgress {
  const progress = getProgress();
  progress.sections[`${moduleId}:${sectionIndex}`] = false;
  saveProgress(progress);
  return progress;
}

export function isSectionComplete(progress: AILiteracyProgress, moduleId: number, sectionIndex: number): boolean {
  return progress.sections[`${moduleId}:${sectionIndex}`] === true;
}

export function areAllSectionsComplete(progress: AILiteracyProgress, moduleId: number, totalSections: number): boolean {
  for (let i = 0; i < totalSections; i++) {
    if (!progress.sections[`${moduleId}:${i}`]) {
      return false;
    }
  }
  return true;
}

export function markModuleComplete(moduleId: number): AILiteracyProgress {
  const progress = getProgress();
  progress.modules[String(moduleId)] = {
    completed: true,
    completedAt: new Date().toISOString(),
  };
  saveProgress(progress);
  return progress;
}

export function isModuleComplete(progress: AILiteracyProgress, moduleId: number): boolean {
  return progress.modules[String(moduleId)]?.completed === true;
}

export function getCompletedModulesCount(progress: AILiteracyProgress): number {
  return Object.values(progress.modules).filter(m => m.completed).length;
}

export function getOverallProgress(progress: AILiteracyProgress, totalModules: number): number {
  const completed = getCompletedModulesCount(progress);
  return Math.round((completed / totalModules) * 100);
}

export function markProgramComplete(): AILiteracyProgress {
  const progress = getProgress();
  progress.completedAt = new Date().toISOString();
  saveProgress(progress);
  return progress;
}

export function resetProgress(): AILiteracyProgress {
  const newProgress = { ...defaultProgress };
  saveProgress(newProgress);
  return newProgress;
}

export function getModuleStatus(progress: AILiteracyProgress, moduleId: number, totalSections: number): "not-started" | "in-progress" | "completed" {
  if (isModuleComplete(progress, moduleId)) {
    return "completed";
  }
  
  for (let i = 0; i < totalSections; i++) {
    if (progress.sections[`${moduleId}:${i}`]) {
      return "in-progress";
    }
  }
  
  return "not-started";
}
