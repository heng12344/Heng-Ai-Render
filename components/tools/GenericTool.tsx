
import React, { useState, useRef, useEffect } from 'react';
import { generateImage } from '../../services/geminiService';
import { saveHistoryItem } from '../../services/galleryService';
import { canGenerate, recordGeneration } from '../../services/usageService';
import { FileUploader } from '../ui/FileUploader';
import { Select, Button, Card, TextArea } from '../ui/CommonUI';
import { LoadingSpinner, DownloadIcon, ErrorIcon, ImageIcon, ZoomInIcon } from '../icons/Icons';
import { Tool } from '../../types';

// FIX: Updated OptionConfig to be a union type that supports both select and textarea inputs.
interface SelectOptionConfig {
  type?: 'select';
  label: string;
  options: string[];
}

interface TextareaOptionConfig {
  type: 'textarea';
  label: string;
  placeholder?: string;
}

type OptionConfig = SelectOptionConfig | TextareaOptionConfig;


interface GenericToolProps {
  activeTool: Tool;
  title: string;
  promptBuilder: (options: Record<string, string>) => string;
  optionsConfig: Record<string, OptionConfig>;
  fileUploadTitle: string;
  buttonText?: string;
  customErrorMessage: string;
  onRequireUnlock: () => void;
  allowPromptEditing?: boolean;
}

export const GenericTool: React.FC<GenericToolProps> = ({ activeTool, title, promptBuilder, optionsConfig, fileUploadTitle, buttonText, customErrorMessage, onRequireUnlock, allowPromptEditing = false }) => {
  const [uploadedFile, setUploadedFile] = useState<{ base64: string; mimeType: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  // FIX: Updated state initialization to handle different option config types (select vs. textarea).
  const [options, setOptions] = useState<Record<string, string>>(
    Object.keys(optionsConfig).reduce((acc, key) => {
      const config = optionsConfig[key];
      let defaultValue: string;
      if (config.type === 'textarea') {
          defaultValue = '';
      } else {
          defaultValue = config.options?.[0] ?? '';
      }
      return { ...acc, [key]: defaultValue };
    }, {})
  );
  const [isDownloadMenuOpen, setIsDownloadMenuOpen] = useState(false);
  const downloadMenuRef = useRef<HTMLDivElement>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [isEditingPrompt, setIsEditingPrompt] = useState(false);
  const [manualPrompt, setManualPrompt] = useState('');

  useEffect(() => {
    if (allowPromptEditing) {
      setManualPrompt(promptBuilder(options));
    }
  }, [options, promptBuilder, allowPromptEditing]);

  useEffect(() => {
    const welcomeShown = localStorage.getItem('welcomeMessageShown_v1');
    if (!welcomeShown) {
        setShowWelcome(true);
        localStorage.setItem('welcomeMessageShown_v1', 'true');
    }
  }, []);

  // Effect to load state when the tool becomes active
  useEffect(() => {
    const savedStateJSON = localStorage.getItem(`toolState_${activeTool}`);
    if (savedStateJSON) {
      try {
        const savedState = JSON.parse(savedStateJSON);
        if (savedState.uploadedFile) {
          setUploadedFile(savedState.uploadedFile);
        }
        if (savedState.options) {
          // Ensure the loaded options are valid for the current configuration
          const validOptions = Object.keys(optionsConfig).reduce((acc, key) => {
             return { ...acc, [key]: savedState.options[key] || options[key] };
          }, {});
          setOptions(validOptions);
        }
      } catch (e) {
        console.error("Failed to parse or apply saved tool state:", e);
        // If parsing fails, remove the corrupted data
        localStorage.removeItem(`toolState_${activeTool}`);
      }
    }
    // When switching to a tool, clear previous results to avoid confusion
    setResultImage(null);
    setError(null);
  }, [activeTool]);

  // Effect to save state whenever user inputs change
  useEffect(() => {
    // Only save if a file has been uploaded to avoid saving empty initial states
    if (uploadedFile) {
      const stateToSave = {
        uploadedFile,
        options,
      };
      localStorage.setItem(`toolState_${activeTool}`, JSON.stringify(stateToSave));
    }
  }, [uploadedFile, options, activeTool]);


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // FIX: Corrected a typo from `downloadMenu_current` to `downloadMenuRef.current`.
      if (downloadMenuRef.current && !downloadMenuRef.current.contains(event.target as Node)) {
        setIsDownloadMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [downloadMenuRef]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsZoomed(false);
      }
    };

    if (isZoomed) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isZoomed]);


  const handleOptionChange = (key: string, value: string) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  const handleGenerate = async () => {
    if (!uploadedFile) {
      setError('សូមបញ្ចូលរូបភាពជាមុនសិន។');
      return;
    }
    
    if (!canGenerate()) {
        onRequireUnlock();
        return;
    }

    setIsLoading(true);
    setError(null);
    // Do not clear the previous result image, so it stays visible under the loading overlay
    // setResultImage(null); 

    try {
      recordGeneration(); // Record generation if user is not unlocked
      const prompt = allowPromptEditing ? manualPrompt : promptBuilder(options);
      const generatedImg = await generateImage(prompt, uploadedFile, customErrorMessage);
      setResultImage(generatedImg);
      saveHistoryItem(generatedImg, title);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = (format: 'png' | 'jpeg') => {
    if (!resultImage) return;

    const convertAndDownload = (mimeType: 'image/png' | 'image/jpeg', extension: 'png' | 'jpg') => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            if (ctx) {
                if (mimeType === 'image/jpeg') {
                    ctx.fillStyle = '#FFFFFF';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                }
                ctx.drawImage(img, 0, 0);
                const dataUrl = canvas.toDataURL(mimeType, 1.0);
                const link = document.createElement('a');
                link.href = dataUrl;
                link.download = `ai-generated-image.${extension}`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                setIsDownloadMenuOpen(false);
            }
        };
        img.crossOrigin = 'anonymous';
        img.src = resultImage;
    }

    if (format === 'png') {
        if (resultImage.startsWith('data:image/png')) {
            const link = document.createElement('a');
            link.href = resultImage;
            link.download = 'ai-generated-image.png';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setIsDownloadMenuOpen(false);
        } else {
             convertAndDownload('image/png', 'png');
        }
    } else if (format === 'jpeg') {
        convertAndDownload('image/jpeg', 'jpg');
    }
  };

  const isAnyTextareaEmpty = Object.keys(optionsConfig).some(key => {
    const config = optionsConfig[key];
    return config.type === 'textarea' && !(options[key] || '').trim();
  });

  const Placeholder = () => (
    <div className="text-center text-text-muted-light dark:text-text-muted-dark flex flex-col items-center justify-center p-8">
      <ImageIcon />
      <h3 className="text-lg font-semibold mt-4">លទ្ធផលនឹងបង្ហាញនៅទីនេះ</h3>
      <p className="text-sm mt-1">បញ្ចូលរូបភាព និងជ្រើសរើសជម្រើសរបស់អ្នក រួចចុច "បង្កើតរូបភាព"។</p>
    </div>
  );

  const LoadingView = () => (
    <div className="absolute inset-0 bg-card-light/90 dark:bg-card-dark/90 flex flex-col items-center justify-center rounded-lg z-10 transition-opacity duration-300">
      <LoadingSpinner />
      <p className="mt-4 text-lg font-semibold text-text-light dark:text-text-dark">AI កំពុងបង្កើតស្នាដៃរបស់អ្នក...</p>
      <p className="text-sm text-text-muted-light dark:text-text-muted-dark">សូមរង់ចាំបន្តិច វាអាចចំណាយពេលមួយនាទី</p>
    </div>
  );

  const ErrorView = ({ message }: { message: string }) => (
    <div className="flex flex-col items-center justify-center text-center p-8">
      <ErrorIcon />
      <h3 className="text-lg font-semibold text-red-500 mt-4">មានបញ្ហាកើតឡើង</h3>
      <p className="text-sm text-text-muted-light dark:text-text-muted-dark max-w-sm">{message}</p>
    </div>
  );
  
  const WelcomePopup = () => (
    <div className="fixed inset-0 bg-background-dark/80 flex items-center justify-center z-50 backdrop-blur-sm p-4">
        <Card className="w-full max-w-md mx-auto p-8 text-center animate-fade-in relative">
              <button 
                onClick={() => setShowWelcome(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="Close welcome message"
              >
                <svg className="w-5 h-5 text-text-muted-light dark:text-text-muted-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            <h2 className="text-2xl font-bold text-text-light dark:text-text-dark mb-2">
                សូមស្វាគមន៍!
            </h2>
            <p className="text-text-muted-light dark:text-text-muted-dark mb-6">
                អ្នកអាចបង្កើតរូបភាពដោយឥតគិតថ្លៃ <span className="font-bold text-primary dark:text-primary-dark">១ ដងក្នុងមួយថ្ងៃ</span>។ ដើម្បីប្រើប្រាស់គ្មានដែនកំណត់ សូមដោះសោគណនីរបស់អ្នក។
            </p>
            <Button onClick={() => setShowWelcome(false)}>យល់ព្រម</Button>
        </Card>
    </div>
  );

  return (
    <>
      {showWelcome && <WelcomePopup />}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4 md:p-8 h-full">
        <Card className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-text-light dark:text-text-dark">{title}</h2>
          <FileUploader onFileUpload={setUploadedFile} title={fileUploadTitle} />
          {Object.keys(optionsConfig).map((key) => {
            const config = optionsConfig[key];
            if (config.type === 'textarea') {
              return (
                <TextArea
                  key={key}
                  label={config.label}
                  placeholder={config.placeholder}
                  value={options[key]}
                  onChange={(e) => handleOptionChange(key, e.target.value)}
                />
              );
            }
            return (
              <Select
                key={key}
                label={config.label}
                options={config.options}
                value={options[key]}
                onChange={(e) => handleOptionChange(key, e.target.value)}
              />
            );
          })}
          {allowPromptEditing && (
            <div className="space-y-2">
              <button
                onClick={() => setIsEditingPrompt(prev => !prev)}
                className="w-full text-sm font-medium text-center rounded-lg px-5 py-2.5 transition-colors bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark text-text-light dark:text-text-dark hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {isEditingPrompt ? 'លាក់ប្រអប់បញ្ចូល' : 'សរសេរប្រអប់បញ្ចូល'}
              </button>
              {isEditingPrompt && (
                <TextArea
                  label="ប្រអប់បញ្ចូលផ្ទាល់ខ្លួន"
                  value={manualPrompt}
                  onChange={(e) => setManualPrompt(e.target.value)}
                  rows={4}
                />
              )}
            </div>
          )}
          <Button onClick={handleGenerate} isLoading={isLoading} disabled={!uploadedFile || isAnyTextareaEmpty || (allowPromptEditing && !manualPrompt.trim())}>
            {isLoading ? 'កំពុងដំណើរការ...' : (buttonText || 'បង្កើតរូបភាព')}
          </Button>
        </Card>

        <Card className="flex items-center justify-center relative overflow-hidden">
          {isLoading && <LoadingView />}
          
          {error && !isLoading && <ErrorView message={error} />}
          
          {!error && resultImage && (
            <>
              <div 
                className="relative group w-full h-full flex items-center justify-center cursor-zoom-in"
                onClick={() => setIsZoomed(true)}
              >
                <img 
                  src={resultImage} 
                  alt="Generated result" 
                  className={`rounded-lg object-contain max-h-full max-w-full transition-all duration-300 ${isLoading ? 'opacity-50' : 'opacity-100'}`} 
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg">
                  <ZoomInIcon />
                </div>
              </div>

              <div className="absolute top-4 right-4 flex items-center gap-2">
                <div className="relative" ref={downloadMenuRef}>
                  <button
                    id="options-menu"
                    aria-haspopup="true"
                    aria-expanded={isDownloadMenuOpen}
                    onClick={() => setIsDownloadMenuOpen(prev => !prev)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg shadow-lg hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:bg-primary-dark dark:hover:bg-primary-dark-hover"
                  >
                    <DownloadIcon />
                    <span>ទាញយក</span>
                  </button>
                  {isDownloadMenuOpen && (
                    <div 
                      className="absolute right-0 mt-2 w-40 origin-top-right bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-10"
                      role="menu" 
                      aria-orientation="vertical" 
                      aria-labelledby="options-menu"
                    >
                      <div className="py-1" role="none">
                        <button
                          onClick={() => handleDownload('png')}
                          className="block w-full text-left px-4 py-2 text-sm text-text-light dark:text-text-dark hover:bg-gray-100 dark:hover:bg-gray-600"
                          role="menuitem"
                        >
                          ទាញយកជា PNG
                        </button>
                        <button
                          onClick={() => handleDownload('jpeg')}
                          className="block w-full text-left px-4 py-2 text-sm text-text-light dark:text-text-dark hover:bg-gray-100 dark:hover:bg-gray-600"
                          role="menuitem"
                        >
                          ទាញយកជា JPG
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              {isZoomed && (
                <div 
                  className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 cursor-zoom-out p-4"
                  onClick={() => setIsZoomed(false)}
                >
                  <img 
                    src={resultImage} 
                    alt="Generated result - zoomed" 
                    className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                  />
                </div>
              )}
            </>
          )}
          
          {!resultImage && !error && !isLoading && <Placeholder />}
        </Card>
      </div>
    </>
  );
};