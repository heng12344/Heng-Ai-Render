

import React from 'react';
import { TOOL_NAMES } from '../../constants';
import { Tool } from '../../types';
import { Card } from '../ui/CommonUI';
// FIX: Import HistoryIcon to use in the toolIcons map.
import { 
    InteriorIcon, ExteriorIcon, StagingIcon, LandscapeIcon, MasterplanIcon, EditorIcon, 
    EnhanceIcon, UpscaleIcon, SketchIcon, AngleIcon, Plan3DIcon, HistoryIcon, FloorPlanIcon 
} from '../icons/Icons';

interface ViewAllToolsProps {
  onSelectTool: (tool: Tool) => void;
}

// FIX: Added the missing [Tool.HISTORY] entry to satisfy the Record<Tool, React.ComponentType> type definition.
const toolIcons: Record<Tool, React.ComponentType> = {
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
    [Tool.VIEW_ALL]: () => null, // Should not be displayed
    [Tool.HISTORY]: HistoryIcon,
};


export const ViewAllTools: React.FC<ViewAllToolsProps> = ({ onSelectTool }) => {
    // FIX: Filtered out the History tool as it is a view, not a generative tool, and should not be displayed here.
    const availableTools = Object.keys(TOOL_NAMES)
        .map(key => Number(key) as Tool)
        .filter(tool => tool !== Tool.VIEW_ALL && tool !== Tool.HISTORY);

  return (
    <div className="p-4 md:p-8">
        <h1 className="text-3xl font-bold text-text-light dark:text-text-dark mb-6">{TOOL_NAMES[Tool.VIEW_ALL]}</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {availableTools.map(tool => {
                const Icon = toolIcons[tool];
                return (
                    <Card 
                        key={tool} 
                        className="cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                        onClick={() => onSelectTool(tool)}
                    >
                        <div className="flex flex-col items-center text-center p-4">
                            <div className="mb-4 text-primary dark:text-primary-dark">
                                {Icon && <Icon />}
                            </div>
                            <h3 className="font-semibold text-lg text-text-light dark:text-text-dark">{TOOL_NAMES[tool]}</h3>
                        </div>
                    </Card>
                );
            })}
        </div>
    </div>
  );
};