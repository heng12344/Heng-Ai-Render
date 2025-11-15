

import React from 'react';
import { Tool } from '../types';
import { GenericTool } from './tools/GenericTool';
import { ViewAllTools } from './tools/ViewAllTools';
import { HistoryView } from './tools/GalleryView';
// FIX: Corrected typo in import from INTERIOR_STYYLES to INTERIOR_STYLES.
import { TOOL_NAMES, INTERIOR_STYLES, EXTERIOR_TIMES, EXTERIOR_LANDSCAPES, ROOM_TYPES, RENDER_ENHANCE_OPTIONS, UPSCALE_RESOLUTIONS, LANDSCAPE_STYLES, LANDSCAPE_CONDITIONS, MASTERPLAN_SCALES, MASTERPLAN_DENSITIES, SUSTAINABILITY_FEATURES } from '../constants';
import { ImageEditorTool } from './tools/ImageEditorTool';

interface DashboardProps {
  activeTool: Tool;
  onSelectTool: (tool: Tool) => void;
  onRequireUnlock: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ activeTool, onSelectTool, onRequireUnlock }) => {
  const renderTool = () => {
    switch (activeTool) {
      case Tool.INTERIOR_AI:
        return <GenericTool 
          activeTool={activeTool}
          title={TOOL_NAMES[Tool.INTERIOR_AI]}
          fileUploadTitle="ចុចដើម្បីបញ្ចូលប្លង់ព្រាង ឬរូបភាព"
          promptBuilder={(options) => `A ultra-realistic interior rendering of this sketch, in a ${options.style} style.`}
          optionsConfig={{
            style: { label: 'ជ្រើសរើសស្ទីល', options: INTERIOR_STYLES }
          }}
          allowPromptEditing={true}
          customErrorMessage="មានបញ្ហាក្នុងការបង្កើតការរចនាផ្ទៃក្នុង។ សូមពិនិត្យមើលរូបភាពរបស់អ្នក ហើយព្យាយាមម្តងទៀត។"
          onRequireUnlock={onRequireUnlock}
        />;
      case Tool.EXTERIOR_AI:
        return <GenericTool
            activeTool={activeTool}
            title={TOOL_NAMES[Tool.EXTERIOR_AI]}
            fileUploadTitle="ចុចដើម្បីបញ្ចូលប្លង់ព្រាងអាគារ"
            promptBuilder={(options) => `A ultra-realistic exterior rendering of this building sketch. Time of day: ${options.time}. Landscape: ${options.landscape}. Style: ${options.style}.`}
            optionsConfig={{
                time: { label: 'ពេលវេលានៃថ្ងៃ', options: EXTERIOR_TIMES },
                landscape: { label: 'ទេសភាព', options: EXTERIOR_LANDSCAPES },
                style: { label: 'ស្ទីល', options: INTERIOR_STYLES } // Assuming same styles for simplicity
            }}
            allowPromptEditing={true}
            customErrorMessage="មានបញ្ហាក្នុងការបង្កើតការរចនាផ្ទៃក្រៅ។ សូមពិនិត្យមើលរូបភាពរបស់អ្នក ហើយព្យាយាមម្តងទៀត។"
            onRequireUnlock={onRequireUnlock}
        />;
      case Tool.VIRTUAL_STAGING:
          return <GenericTool
              activeTool={activeTool}
              title={TOOL_NAMES[Tool.VIRTUAL_STAGING]}
              fileUploadTitle="ចុចដើម្បីបញ្ចូលរូបភាពបន្ទប់ទទេ"
              promptBuilder={(options) => `Virtually stage this empty room as a ${options.roomType} with a ${options.style} style.`}
              optionsConfig={{
                  roomType: { label: 'ប្រភេទបន្ទប់', options: ROOM_TYPES },
                  style: { label: 'ស្ទីលបន្ទប់', options: INTERIOR_STYLES }
              }}
              customErrorMessage="មានបញ្ហាក្នុងការអនុវត្តការរៀបចំនិម្មិត។ សូមប្រាកដថាអ្នកបានបញ្ចូលរូបភាពបន្ទប់ទទេ ហើយព្យាយាមម្តងទៀត។"
              onRequireUnlock={onRequireUnlock}
          />;
      case Tool.IMAGE_EDITOR:
        return <ImageEditorTool onRequireUnlock={onRequireUnlock} />;
      case Tool.RENDER_ENHANCE:
          return <GenericTool
              activeTool={activeTool}
              title={TOOL_NAMES[Tool.RENDER_ENHANCE]}
              fileUploadTitle="ចុចដើម្បីបញ្ចូលរូបភាព Render"
              promptBuilder={(options) => `Enhance this rendered image to have a ${options.effect} feel. Improve clarity, contrast, reflections, and materials.`}
              optionsConfig={{
                  effect: { label: 'បែបផែន', options: RENDER_ENHANCE_OPTIONS }
              }}
              customErrorMessage="មានបញ្ហាក្នុងការបង្កើនគុណភាព Render។ សូមព្យាយាមម្តងទៀតជាមួយរូបភាពផ្សេងទៀត។"
              onRequireUnlock={onRequireUnlock}
          />;
       case Tool.IMAGE_UPSCALE:
          return <GenericTool
              activeTool={activeTool}
              title={TOOL_NAMES[Tool.IMAGE_UPSCALE]}
              fileUploadTitle="ចុចដើម្បីបញ្ចូលរូបភាព"
              promptBuilder={(options) => `Upscale this image to ${options.resolution} resolution. Preserve textures and lighting detail.`}
              optionsConfig={{
                  resolution: { label: 'ទំហំ', options: UPSCALE_RESOLUTIONS }
              }}
              customErrorMessage="មានបញ្ហាក្នុងការបង្កើនទំហំរូបភាព។ សូមព្យាយាមម្តងទៀត។"
              onRequireUnlock={onRequireUnlock}
          />;
      case Tool.SKETCH_TO_IMAGE:
          return <GenericTool
              activeTool={activeTool}
              title={TOOL_NAMES[Tool.SKETCH_TO_IMAGE]}
              fileUploadTitle="ចុចដើម្បីបញ្ចូលរូបគំនូស"
              promptBuilder={(options) => `Interpret the lines and shapes in this architectural sketch to generate a detailed, ultra-realistic rendering. The final image should be a fully realized building within a ${options.landscape} environment, maintaining the core design elements of the sketch.`}
              optionsConfig={{
                  landscape: { label: 'បរិស្ថាន', options: EXTERIOR_LANDSCAPES }
              }}
              customErrorMessage="មានបញ្ហាក្នុងការបំប្លែងប្លង់ព្រាងទៅជារូបភាព។ សូមប្រាកដថាប្លង់ព្រាងរបស់អ្នកច្បាស់លាស់ ហើយព្យាយាមម្តងទៀត។"
              onRequireUnlock={onRequireUnlock}
          />;
      case Tool.PLAN_2D_TO_3D:
        return <GenericTool 
          activeTool={activeTool}
          title={TOOL_NAMES[Tool.PLAN_2D_TO_3D]}
          fileUploadTitle="ចុចដើម្បីបញ្ចូលប្លង់ 2D"
          promptBuilder={(options) => `Convert this 2D floor plan into a ultra-realistic 3D interior rendering with a ${options.style} style.`}
          optionsConfig={{
            style: { label: 'ជ្រើសរើសស្ទីល', options: INTERIOR_STYLES }
          }}
          customErrorMessage="មានបញ្ហាក្នុងការបំប្លែងប្លង់ 2D ទៅ 3D។ សូមពិនិត្យមើលប្លង់របស់អ្នក ហើយព្យាយាមម្តងទៀត។"
          onRequireUnlock={onRequireUnlock}
        />;
      case Tool.MULTI_ANGLE:
        return <GenericTool
            activeTool={activeTool}
            title={TOOL_NAMES[Tool.MULTI_ANGLE]}
            fileUploadTitle="ចុចដើម្បីបញ្ចូលរូបភាពអាគារ"
            promptBuilder={(options) => `Generate multiple different camera angles and perspectives of this architectural design based on the following instructions: ${options.angles}. Ensure the architectural style, materials, and lighting from the original image are maintained.`}
            optionsConfig={{
                angles: {
                    type: 'textarea',
                    label: 'ពិពណ៌នាអំពីជ្រុងដែលចង់បាន',
                    placeholder: 'ឧទាហរណ៍៖ "ទិដ្ឋភាពពីលើអាកាស, ទិដ្ឋភាពពីផ្លូវ, ទិដ្ឋភាពខាងក្រោយ, និងទិដ្ឋភាពជិតៗនៃច្រកចូល"'
                }
            }}
            buttonText="បង្កើតទិដ្ឋភាព"
            customErrorMessage="មានបញ្ហាក្នុងការបង្កើតទិដ្ឋភាពច្រើនជ្រុង។ សូមពិនិត្យមើលការណែនាំរបស់អ្នក ហើយព្យាយាមម្តងទៀត។"
            onRequireUnlock={onRequireUnlock}
        />;
      case Tool.LANDSCAPE_AI:
        return <GenericTool
            activeTool={activeTool}
            title={TOOL_NAMES[Tool.LANDSCAPE_AI]}
            fileUploadTitle="ចុចដើម្បីបញ្ចូលរូបភាពទីតាំង"
            promptBuilder={(options) => `Create a realistic and aesthetically pleasing landscape design for this image. The style should be ${options.style} under ${options.condition} conditions. Focus on plant selection, hardscaping, and overall harmony with the existing environment.`}
            optionsConfig={{
                style: { label: 'ស្ទីលទេសភាព', options: LANDSCAPE_STYLES },
                condition: { label: 'លក្ខខណ្ឌបរិស្ថាន', options: LANDSCAPE_CONDITIONS },
            }}
            customErrorMessage="មានបញ្ហាក្នុងការបង្កើតការរចនាទេសភាព។ សូមពិនិត្យមើលរូបភាពរបស់អ្នក ហើយព្យាយាមម្តងទៀត។"
            onRequireUnlock={onRequireUnlock}
        />;
      case Tool.MASTERPLAN_AI:
        return <GenericTool
            activeTool={activeTool}
            title={TOOL_NAMES[Tool.MASTERPLAN_AI]}
            fileUploadTitle="ចុចដើម្បីបញ្ចូលប្លង់ទីតាំង ឬគំនូសព្រាង"
            promptBuilder={(options) => `Create a comprehensive and coherent masterplan for this site sketch. The desired scale is ${options.scale}, with a ${options.density} density. Incorporate the following sustainability feature: ${options.sustainability}. The design should include residential, commercial, and green spaces in a harmonious layout.`}
            optionsConfig={{
                scale: { label: 'មាត្រដ្ឋាន', options: MASTERPLAN_SCALES },
                density: { label: 'ដង់ស៊ីតេ', options: MASTERPLAN_DENSITIES },
                sustainability: { label: 'លក្ខណៈពិសេសនិរន្តរភាព', options: SUSTAINABILITY_FEATURES },
            }}
            customErrorMessage="មានបញ្ហាក្នុងការបង្កើតប្លង់មេ។ សូមពិនិត្យមើលរូបភាពរបស់អ្នក ហើយព្យាយាមម្តងទៀត។"
            onRequireUnlock={onRequireUnlock}
        />;
      case Tool.AI_FLOOR_PLAN:
        return <GenericTool
            activeTool={activeTool}
            title={TOOL_NAMES[Tool.AI_FLOOR_PLAN]}
            fileUploadTitle="ចុចដើម្បីបញ្ចូលប្លង់ 2D"
            promptBuilder={(options) => `Generate a furnished and styled 2D floor plan based on this empty 2D floor plan image. The style should be ${options.style}. Additional instructions: ${options.prompt}. The final output must be a top-down, 2D floor plan image, not a 3D render.`}
            optionsConfig={{
                prompt: {
                    type: 'textarea',
                    label: 'បន្ថែមការពិពណ៌នា (Prompt)',
                    placeholder: 'ឧទាហរណ៍៖ បន្ថែមតុធំមួយនៅกลางបន្ទប់, ដាក់សាឡុងពណ៌ប្រផេះ...'
                },
                style: {
                    label: 'ជ្រើសរើសស្ទីល',
                    options: INTERIOR_STYLES
                }
            }}
            buttonText="បង្កើតប្លង់"
            customErrorMessage="មានបញ្ហាក្នុងការបង្កើតប្លង់។ សូមពិនិត្យមើលរូបភាពរបស់អ្នក ហើយព្យាយាមម្តងទៀត។"
            onRequireUnlock={onRequireUnlock}
        />;
      case Tool.HISTORY:
        return <HistoryView />;
      case Tool.VIEW_ALL:
      default:
        return <ViewAllTools onSelectTool={onSelectTool} />;
    }
  };

  return <div className="h-full w-full overflow-y-auto">{renderTool()}</div>;
};