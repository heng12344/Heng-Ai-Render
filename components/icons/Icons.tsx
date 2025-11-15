
import React from 'react';

const iconProps = {
  className: "w-6 h-6",
  strokeWidth: 1.5,
  stroke: "currentColor",
  fill: "none",
  strokeLinecap: "round" as "round",
  strokeLinejoin: "round" as "round",
};

export const AllToolsIcon = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/>
  </svg>
);

export const InteriorIcon = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M2 3h20v18H2zM2 8h20M8 21V8"/>
  </svg>
);

export const ExteriorIcon = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M3 21h18M5 21V5l8-3 8 3v16"/>
  </svg>
);

export const StagingIcon = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M12 21l-8-5v-6l8 5 8-5v6zM4 10l8 5 8-5"/>
    <path d="M4 15l8 5 8-5"/>
  </svg>
);

export const LandscapeIcon = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M14 16l-4-4-4 4-2-2 6-6 6 6zM4 20h16"/>
    <path d="M12 20v-4"/>
  </svg>
);

export const MasterplanIcon = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M8 3H5a2 2 0 00-2 2v3m15-5h3a2 2 0 012 2v3M8 21H5a2 2 0 01-2-2v-3m15 5h3a2 2 0 002-2v-3"/>
    <path d="M3 12h18"/>
  </svg>
);

export const EditorIcon = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
  </svg>
);

export const EnhanceIcon = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M12 2.69l5.66 5.66a8 8 0 11-11.32 0L12 2.69z"/>
    <path d="M12 2v20M2 12h20"/>
  </svg>
);

export const UpscaleIcon = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M12 5v14m-7-7h14"/>
    <path d="M21 12l-3-3m3 3l-3 3"/>
    <path d="M3 12l3-3m-3 3l3 3"/>
  </svg>
);

export const SketchIcon = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M21.174 6.812a1 1 0 00-1.414 0l-1.414 1.414-1.414-1.414a1 1 0 00-1.414 0l-1.414 1.414-1.414-1.414a1 1 0 00-1.414 0l-1.414 1.414-1.414-1.414a1 1 0 00-1.414 0l-3.182 3.182a1 1 0 000 1.414l10.586 10.586a1 1 0 001.414 0l1.414-1.414-1.414-1.414a1 1 0 000-1.414l1.414-1.414-1.414-1.414a1 1 0 000-1.414l1.414-1.414-1.414-1.414a1 1 0 000-1.414l1.414-1.414z"/>
    <path d="M4 20l-1-1 3-3"/>
  </svg>
);

export const AngleIcon = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M3 21V3l18 9L3 21z"/>
    <path d="M13 12L3 6"/>
    <path d="M13 12L3 18"/>
  </svg>
);

export const FloorPlanIcon = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M3 3h18v18H3z"/>
    <path d="M9 3v18"/>
    <path d="M15 3v9"/>
    <path d="M3 9h12"/>
    <path d="M3 15h6"/>
  </svg>
);

export const Plan3DIcon = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M5 3h14v18H5z"/>
    <path d="M19 3l-7 4-7-4"/>
    <path d="M12 7v14"/>
  </svg>
);


export const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M12 12a5 5 0 100-10 5 5 0 000 10z" />
    </svg>
);

export const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);

export const UploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto mb-4 text-text-muted-light dark:text-text-muted-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
);

export const LoadingSpinner = () => (
  <svg
    className="animate-spin h-10 w-10 text-primary dark:text-primary-dark"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    ></circle>
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    ></path>
  </svg>
);

export const HomeIcon = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

export const DownloadIcon = () => (
  <svg {...iconProps} className="w-5 h-5" viewBox="0 0 24 24">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

export const ErrorIcon = () => (
    <svg className="w-16 h-16 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);

export const ImageIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4 text-text-muted-light dark:text-text-muted-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

export const HistoryIcon = () => (
  <svg {...iconProps} viewBox="0 0 24 24">
    <rect x="3" y="3" width="7" height="7"></rect>
    <rect x="14" y="3" width="7" height="7"></rect>
    <rect x="3" y="14" width="7" height="7"></rect>
    <rect x="14" y="14" width="7" height="7"></rect>
  </svg>
);

export const TrashIcon = () => (
  <svg {...iconProps} className="w-5 h-5" viewBox="0 0 24 24">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);

export const ZoomInIcon = () => (
  <svg {...iconProps} className="w-8 h-8 text-white" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    <line x1="11" y1="8" x2="11" y2="14"></line>
    <line x1="8" y1="11" x2="14" y2="11"></line>
  </svg>
);

export const TelegramIcon = () => (
  <svg {...iconProps} className="w-5 h-5 mr-2" viewBox="0 0 24 24" strokeWidth="2" stroke="white" fill="none">
    <path d="M15 10l-4 4 6 6 4-18-18 8 6 2 2 6 3-4z" />
  </svg>
);

export const FacebookIcon = () => (
  <svg {...iconProps} className="w-5 h-5 mr-2" viewBox="0 0 24 24" strokeWidth="2" stroke="white" fill="none">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

export const LockIcon = () => (
    <svg {...iconProps} className="w-5 h-5" strokeWidth="2" stroke="white" fill="none" viewBox="0 0 24 24">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
);
