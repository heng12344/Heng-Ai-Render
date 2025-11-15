import React, { useState, useRef, useEffect, useCallback } from 'react';
import { FileUploader } from '../ui/FileUploader';
import { Button, Card, TextArea, Slider, Input } from '../ui/CommonUI';
import { generateImage } from '../../services/geminiService';
import { saveHistoryItem } from '../../services/galleryService';
import { canGenerate, recordGeneration } from '../../services/usageService';
import { LoadingSpinner, DownloadIcon, ErrorIcon, ImageIcon, ZoomInIcon } from '../icons/Icons';

interface ImageEditorToolProps {
  onRequireUnlock: () => void;
}

const initialAdjustments = {
  brightness: 100,
  contrast: 100,
  saturation: 100,
};

type FilterType = 'none' | 'grayscale' | 'sepia' | 'invert';

export const ImageEditorTool: React.FC<ImageEditorToolProps> = ({ onRequireUnlock }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [adjustments, setAdjustments] = useState(initialAdjustments);
  const [activeFilter, setActiveFilter] = useState<FilterType>('none');
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [aspectRatio, setAspectRatio] = useState(1);
  const [lockAspectRatio, setLockAspectRatio] = useState(true);

  const [aiPrompt, setAiPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const drawImage = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !originalImage) return;

    const { brightness, contrast, saturation } = adjustments;
    let filterString = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
    if (activeFilter === 'grayscale') filterString += ' grayscale(100%)';
    if (activeFilter === 'sepia') filterString += ' sepia(100%)';
    if (activeFilter === 'invert') filterString += ' invert(100%)';

    canvas.width = dimensions.width;
    canvas.height = dimensions.height;
    ctx.filter = filterString.trim();
    ctx.drawImage(originalImage, 0, 0, canvas.width, canvas.height);
  }, [originalImage, adjustments, activeFilter, dimensions]);

  useEffect(() => {
    if (originalImage) {
      drawImage();
    }
  }, [drawImage]);

  const handleFileUpload = ({ base64, mimeType }: { base64: string; mimeType: string }) => {
    setIsLoading(true);
    const img = new Image();
    img.onload = () => {
      setOriginalImage(img);
      setDimensions({ width: img.naturalWidth, height: img.naturalHeight });
      setAspectRatio(img.naturalWidth / img.naturalHeight);
      handleResetAll();
      setIsLoading(false);
    };
    img.onerror = () => {
      setError("Could not load the image. It might be corrupted or unsupported.");
      setIsLoading(false);
    };
    img.src = `data:${mimeType};base64,${base64}`;
  };

  const handleResetAll = () => {
    setAdjustments(initialAdjustments);
    setActiveFilter('none');
    setAiPrompt('');
    setError(null);
    if (originalImage) {
        setDimensions({ width: originalImage.naturalWidth, height: originalImage.naturalHeight });
    }
  };
  
  const handleAdjustmentChange = (key: keyof typeof adjustments, value: string) => {
    setAdjustments(prev => ({ ...prev, [key]: parseInt(value, 10) }));
  };
  
  const handleDimensionChange = (axis: 'width' | 'height', value: string) => {
    const numValue = parseInt(value, 10) || 0;
    if (lockAspectRatio) {
      if (axis === 'width') {
        setDimensions({ width: numValue, height: Math.round(numValue / aspectRatio) });
      } else {
        setDimensions({ width: Math.round(numValue * aspectRatio), height: numValue });
      }
    } else {
      setDimensions(prev => ({ ...prev, [axis]: numValue }));
    }
  };

  const handleGenerate = async () => {
    const canvas = canvasRef.current;
    if (!canvas || !originalImage) {
      setError('Please upload an image first.');
      return;
    }
    if (!canGenerate()) {
      onRequireUnlock();
      return;
    }
    if (!aiPrompt.trim()) {
      setError('Please enter a description for the AI edit.');
      return;
    }

    setIsLoading(true);
    setError(null);

    const currentCanvasImage = canvas.toDataURL('image/png').split(',')[1];

    try {
      recordGeneration();
      const generatedImgSrc = await generateImage(
        aiPrompt, 
        { base64: currentCanvasImage, mimeType: 'image/png' }, 
        'Failed to apply AI edit.'
      );
      
      const newImg = new Image();
      newImg.onload = () => {
        setOriginalImage(newImg); // The AI-edited image becomes the new base
        setDimensions({ width: newImg.naturalWidth, height: newImg.naturalHeight });
        setAspectRatio(newImg.naturalWidth / newImg.naturalHeight);
        handleResetAll(); // Reset adjustments for the new image
        saveHistoryItem(generatedImgSrc, 'Image Editor');
      };
      newImg.src = generatedImgSrc;

    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'edited-image.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const FilterButton: React.FC<{type: FilterType, label: string}> = ({ type, label }) => (
    <button 
      onClick={() => setActiveFilter(type)}
      className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeFilter === type ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-4 md:p-8 h-full">
      {/* Left Controls Column */}
      <div className="lg:col-span-1 flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-text-light dark:text-text-dark">Image Editor</h2>
        <FileUploader onFileUpload={handleFileUpload} title="Click to upload image" />
        
        <Card>
          <div className="space-y-4">
            <Slider label="Brightness" min={0} max={200} value={adjustments.brightness} onChange={e => handleAdjustmentChange('brightness', e.target.value)} displayValue={`${adjustments.brightness}%`} />
            <Slider label="Contrast" min={0} max={200} value={adjustments.contrast} onChange={e => handleAdjustmentChange('contrast', e.target.value)} displayValue={`${adjustments.contrast}%`} />
            <Slider label="Saturation" min={0} max={200} value={adjustments.saturation} onChange={e => handleAdjustmentChange('saturation', e.target.value)} displayValue={`${adjustments.saturation}%`} />
          </div>
        </Card>

        <Card>
            <div className="grid grid-cols-2 gap-2">
                <FilterButton type="none" label="None" />
                <FilterButton type="grayscale" label="Grayscale" />
                <FilterButton type="sepia" label="Sepia" />
                <FilterButton type="invert" label="Invert" />
            </div>
        </Card>
        
        <Card>
            <h3 className="font-semibold mb-4">Resize</h3>
             <div className="flex items-center gap-2 mb-2">
                <Input label="Width" type="number" value={dimensions.width} onChange={e => handleDimensionChange('width', e.target.value)} />
                <Input label="Height" type="number" value={dimensions.height} onChange={e => handleDimensionChange('height', e.target.value)} />
            </div>
            <div className="flex items-center">
                <input type="checkbox" id="lock-aspect" checked={lockAspectRatio} onChange={e => setLockAspectRatio(e.target.checked)} className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary dark:focus:ring-primary-dark dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                <label htmlFor="lock-aspect" className="ml-2 text-sm font-medium text-text-light dark:text-text-dark">Lock Aspect Ratio</label>
            </div>
        </Card>

        <Card>
          <TextArea label="Describe AI Edit" placeholder="e.g., 'change background to a beach', 'add a cat'..." value={aiPrompt} onChange={e => setAiPrompt(e.target.value)} />
          <Button onClick={handleGenerate} isLoading={isLoading} disabled={!originalImage || !aiPrompt.trim()} className="mt-4">Apply AI Edit</Button>
        </Card>
        
        <Button onClick={handleResetAll} disabled={!originalImage} className="bg-gray-500 hover:bg-gray-600 dark:bg-gray-600 dark:hover:bg-gray-700">Reset All</Button>
      </div>

      {/* Right Image Viewer Column */}
      <div className="lg:col-span-2 flex items-center justify-center relative overflow-hidden bg-background-light dark:bg-background-dark rounded-xl border border-border-light dark:border-border-dark min-h-[400px] lg:min-h-0">
        {isLoading && (
            <div className="absolute inset-0 bg-card-light/90 dark:bg-card-dark/90 flex flex-col items-center justify-center z-10">
                <LoadingSpinner />
                <p className="mt-4 text-lg font-semibold">Processing...</p>
            </div>
        )}
        {error && !isLoading && (
            <div className="text-center p-4">
                <ErrorIcon />
                <h3 className="text-lg font-semibold text-red-500 mt-4">An Error Occurred</h3>
                <p className="text-sm max-w-sm">{error}</p>
            </div>
        )}
        {!originalImage && !error && !isLoading && (
            <div className="text-center text-text-muted-light dark:text-text-muted-dark p-8">
                <ImageIcon />
                <h3 className="text-lg font-semibold mt-4">Your Canvas</h3>
                <p className="text-sm mt-1">Upload an image to start editing</p>
            </div>
        )}
        <canvas ref={canvasRef} className={`max-w-full max-h-full object-contain ${!originalImage || error ? 'hidden' : ''}`} />
        
        {originalImage && !error && (
            <div className="absolute top-4 right-4">
                <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg shadow-lg hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:bg-primary-dark dark:hover:bg-primary-dark-hover"
                >
                    <DownloadIcon />
                    <span>Download</span>
                </button>
            </div>
        )}
      </div>
    </div>
  );
};