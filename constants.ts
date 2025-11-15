import { Tool } from './types';

export const TOOL_NAMES: Record<Tool, string> = {
  [Tool.VIEW_ALL]: 'ឧបករណ៍ទាំងអស់',
  [Tool.INTERIOR_AI]: 'AI រចនាផ្ទៃក្នុង',
  [Tool.EXTERIOR_AI]: 'AI រចនាផ្ទៃក្រៅ',
  [Tool.VIRTUAL_STAGING]: 'ការរៀបចំនិម្មិត',
  [Tool.LANDSCAPE_AI]: 'AI រចនាទេសភាព',
  [Tool.MASTERPLAN_AI]: 'AI រចនាប្លង់មេ',
  [Tool.AI_FLOOR_PLAN]: 'AI ប្លង់ផ្ទះ 2D',
  [Tool.IMAGE_EDITOR]: 'កម្មវិធីកែរូបភាព',
  [Tool.RENDER_ENHANCE]: 'បង្កើនគុណភាព Render',
  [Tool.IMAGE_UPSCALE]: 'បង្កើនទំហំរូបភាព',
  [Tool.SKETCH_TO_IMAGE]: 'ប្លង់ព្រាងទៅរូបភាព',
  [Tool.MULTI_ANGLE]: 'Render ច្រើនជ្រុង',
  [Tool.PLAN_2D_TO_3D]: 'ប្លង់ 2D ទៅ 3D',
  [Tool.HISTORY]: 'ប្រវត្តិ',
};

export const INTERIOR_STYLES = [
    'តិចនិយម (Minimalist)', 'ផ្ទះកសិដ្ឋាន (Farmhouse)', 'បូហូ (Boho)', 'ខូឃីត (Coquette)', 'ជនបទ (Country)', 
    'ខोटेចខរ (Cottagecore)', 'ឆ្នេរសមុទ្រ (Coastal)', 'បារាំង (French)', 'ជប៉ុនឌី (Japandi)', 
    'ទំនើបពាក់កណ្តាលសតវត្ស (Mid-Century Modern)', 'វិចតូរីយ៉ា (Victorian)', 'ឧស្សាហកម្ម (Industrial)', 
    'ហ្គោធិក (Gothic)', 'ស្កេនឌី (Scandi)', 'អតិបរិមា (Maximalist)', 'សហសម័យ (Contemporary)', 'អាតដេកូ (Art Deco)', 
    'វ៉ាប៊ីសាប៊ី (Wabi Sabi)', 'សាប៊ីឈីក (Shabby Chic)', 'នាវាចរណ៍ (Nautical)', 'ទំនើបរួមសម័យ (Modern Contemporary)', 
    'ប្រណិត (Luxury)', 'ស្កេនឌីណាវី (Scandinavian)', 'ទំនើប (Modern)', 'ឧស្សាហកម្មឆ្នេរ (Coastal-Industrial)', 
    'វីនតေ့អាមេរិក (American Vintage)', 'នីអូបុរាណ (Neo-Classican)', 'អនាគតនិយម (Futuristic)', 'ប្រាកដនិយម (Realistic)'
];

export const EXTERIOR_TIMES = [
    'ពេលព្រឹក (Morning)', 'ពេលថ្ងៃត្រង់ (Noon)', 'ពេលរសលៀល (Afternoon)', 'ពេលយប់ (Night)', 'កំពុងភ្លៀង (Raining)', 
    'រាំងភ្លៀង (Rain stopped)', 'ពន្លឺភ្លឺ (Bright light)', 'មានព្រិល (Snow)'
];

export const EXTERIOR_LANDSCAPES = [
    'ទីក្រុង (Cityscape)', 'ជនបទ (Countryside)', 'ព្រៃឈើ (Forest)', 'វាលខ្សាច់ (Desert)', 'ភ្នំ (Mountain)', 
    'ឆ្នេរសមុទ្រ (Coastal)', 'តំបន់ត្រូពិក (Tropical)', 'វាលស្មៅ (Grassland)', 'តំបន់ត្រជាក់ (Tundra)', 'ដីសើម (Wetland)'
];

export const ROOM_TYPES = [
    'បន្ទប់ទទួលភ្ញៀវ (Living Room)', 'បន្ទប់ទទួលទានអាហារ (Dining Room)', 'ផ្ទះបាយ (Kitchen)', 'បន្ទប់គេង (Bedroom)',
    'បន្ទប់ទឹក (Bathroom)', 'ការិយាល័យ (Office)', 'បន្ទប់ប្រជុំ (Meeting Room)', 'ភោជនីយដ្ឋាន (Restaurant)'
];

export const RENDER_ENHANCE_OPTIONS = ['ភាពយន្ត (Cinematic)', 'ប្រាកដនិយម (Realistic)', 'លម្អិតខ្ពស់ (High Detail)'];

export const UPSCALE_RESOLUTIONS = ['2K', '4K', '8K', '16K', '32K', '64K'];

export const LANDSCAPE_STYLES = [
    'សួនជប៉ុន (Japanese Garden)', 'ខ្ទមជនបទអង់គ្លេស (English Cottage)', 'ឋានសួគ៌ត្រូពិច (Tropical Paradise)',
    'ទំនើបតិចនិយម (Modern Minimalist)', 'អូអេស៊ីសវាលខ្សាច់ (Desert Oasis)', 'សួនព្រៃឈើ (Woodland Garden)',
    'សួនមេឌីទែរ៉ាណេ (Mediterranean Garden)', 'សួនថ្ម (Rock Garden)'
];

export const LANDSCAPE_CONDITIONS = [
    'ថ្ងៃមានពន្លឺថ្ងៃ (Sunny Day)', 'មេឃស្រទុំ (Overcast)', 'អ័ព្ទពេលព្រឹក (Misty Morning)',
    'ម៉ោងមាស (Golden Hour)', 'ក្រោយភ្លៀង (After Rain)', 'រដូវស្លឹកឈើជ្រុះ (Autumn)'
];

export const MASTERPLAN_SCALES = [
    'សង្កាត់តូច (Small Neighborhood)', 'ប្លុកទីក្រុងធំ (Large City Block)', 'ខណ្ឌក្នុងក្រុង (Urban District)'
];

export const MASTERPLAN_DENSITIES = [
    'ដង់ស៊ីតេទាប (Low Density)', 'ដង់ស៊ីតេមធ្យម (Medium Density)', 'ដង់ស៊ីតេខ្ពស់ (High Density)'
];

export const SUSTAINABILITY_FEATURES = [
    'ដំបូលបៃតង (Green Roofs)', 'បន្ទះសូឡា (Solar Panels)', 'ផ្លូវដើរ (Walkable Paths)',
    'ការប្រមូលទឹកភ្លៀង (Rainwater Harvesting)', 'សួនសហគមន៍ (Community Gardens)'
];