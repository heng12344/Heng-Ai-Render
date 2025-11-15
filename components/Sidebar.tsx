

import React from 'react';
import { Tool } from '../types';
import { TOOL_NAMES } from '../constants';
import { 
    AllToolsIcon, InteriorIcon, ExteriorIcon, StagingIcon, LandscapeIcon, MasterplanIcon, 
    EditorIcon, EnhanceIcon, UpscaleIcon, SketchIcon, AngleIcon, Plan3DIcon, HistoryIcon, FloorPlanIcon
} from './icons/Icons';

interface SidebarProps {
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;
}

const toolIcons: Record<Tool, React.ComponentType> = {
    [Tool.VIEW_ALL]: AllToolsIcon,
    [Tool.INTERIOR_AI]: InteriorIcon,
    [Tool.EXTERIOR_AI]: ExteriorIcon,
    [Tool.VIRTUAL_STAGING]: StagingIcon,
    [Tool.LANDSCAPE_AI]: LandscapeIcon,
    [Tool.MASTERPLAN_AI]: MasterplanIcon,
    [Tool.AI_FLOOR_PLAN]: FloorPlanIcon,
    [Tool.IMAGE_EDITOR]: EditorIcon,
    [Tool.RENDER_ENHANCE]: EnhanceIcon,
    [Tool.IMAGE_UPSCALE]: UpscaleIcon,
    [Tool.SKETCH_TO_IMAGE]: SketchIcon,
    [Tool.MULTI_ANGLE]: AngleIcon,
    [Tool.PLAN_2D_TO_3D]: Plan3DIcon,
    [Tool.HISTORY]: HistoryIcon,
};

const mainTools = [
  Tool.VIEW_ALL,
  Tool.INTERIOR_AI,
  Tool.EXTERIOR_AI,
  Tool.VIRTUAL_STAGING,
  Tool.LANDSCAPE_AI,
  Tool.MASTERPLAN_AI,
  Tool.AI_FLOOR_PLAN,
  Tool.PLAN_2D_TO_3D,
  Tool.SKETCH_TO_IMAGE,
  Tool.MULTI_ANGLE,
  Tool.IMAGE_EDITOR,
  Tool.RENDER_ENHANCE,
  Tool.IMAGE_UPSCALE,
];

const managementTools = [
  Tool.HISTORY,
];

const SidebarItem: React.FC<{
  tool: Tool;
  isActive: boolean;
  onClick: () => void;
}> = ({ tool, isActive, onClick }) => {
  const Icon = toolIcons[tool];
  return (
    <button
      onClick={onClick}
      className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
        isActive
          ? 'bg-primary/20 text-primary dark:text-primary-dark'
          : 'text-text-muted-light dark:text-text-muted-dark hover:bg-gray-100 dark:hover:bg-gray-700'
      }`}
    >
      <Icon />
      <span className="ml-4">{TOOL_NAMES[tool]}</span>
    </button>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ activeTool, setActiveTool }) => {
  return (
    <aside className="w-64 flex-shrink-0 bg-card-light dark:bg-card-dark p-4 border-r border-border-light dark:border-border-dark hidden md:flex flex-col">
      <div className="flex items-center mb-8 px-2">
        <svg className="w-8 h-8 text-primary dark:text-primary-dark" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5z"/>
        </svg>
        <h1 className="ml-2 text-xl font-bold text-text-light dark:text-text-dark">APP ហេង គង់ហេង</h1>
      </div>
      <nav className="flex flex-col gap-2">
        {mainTools.map((tool) => (
            <SidebarItem
              key={tool}
              tool={tool}
              isActive={activeTool === tool}
              onClick={() => setActiveTool(tool)}
            />
          ))}
        <hr className="my-2 border-border-light dark:border-border-dark" />
        {managementTools.map((tool) => (
          <SidebarItem
            key={tool}
            tool={tool}
            isActive={activeTool === tool}
            onClick={() => setActiveTool(tool)}
          />
        ))}
      </nav>
    </aside>
  );
};