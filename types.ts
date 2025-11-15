
export enum Tool {
  VIEW_ALL,
  INTERIOR_AI,
  EXTERIOR_AI,
  VIRTUAL_STAGING,
  LANDSCAPE_AI,
  MASTERPLAN_AI,
  AI_FLOOR_PLAN,
  IMAGE_EDITOR,
  RENDER_ENHANCE,
  IMAGE_UPSCALE,
  SKETCH_TO_IMAGE,
  MULTI_ANGLE,
  PLAN_2D_TO_3D,
  HISTORY,
}

export type Theme = 'light' | 'dark';

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

export interface HistoryItem {
  id: string;
  imageData: string;
  toolName: string;
  timestamp: number;
}