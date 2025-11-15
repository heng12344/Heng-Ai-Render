import React, { useState, useCallback } from 'react';
import { UploadIcon } from '../icons/Icons';

interface FileUploaderProps {
  onFileUpload: (fileData: { base64: string; mimeType: string }) => void;
  title: string;
}

export const FileUploader: React.FC<FileUploaderProps> = ({ onFileUpload, title }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        if (base64String) {
          onFileUpload({ base64: base64String, mimeType: file.type });
          setPreview(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleDrop = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        if (base64String) {
          onFileUpload({ base64: base64String, mimeType: file.type });
          setPreview(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  }, [onFileUpload]);

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleDragEnter = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  return (
    <div className="w-full">
      <label
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        className={`flex flex-col items-center justify-center w-full h-64 border-2 border-border-light dark:border-border-dark border-dashed rounded-lg cursor-pointer bg-card-light dark:bg-card-dark transition-colors ${
          isDragging 
          ? 'border-primary dark:border-primary-dark bg-primary/10' 
          : 'hover:bg-background-light dark:hover:bg-gray-800'
        }`}
      >
        {preview ? (
          <img src={preview} alt="Preview" className="object-contain h-full w-full rounded-lg" />
        ) : (
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <UploadIcon />
            <p className="mb-2 text-sm text-text-muted-light dark:text-text-muted-dark"><span className="font-semibold">{title}</span></p>
            <p className="text-xs text-text-muted-light dark:text-text-muted-dark">SVG, PNG, JPG or GIF</p>
          </div>
        )}
        <input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
      </label>
      {fileName && <p className="text-xs mt-2 text-text-muted-light dark:text-text-muted-dark">ឯកសារដែលបានជ្រើសរើស៖ {fileName}</p>}
    </div>
  );
};