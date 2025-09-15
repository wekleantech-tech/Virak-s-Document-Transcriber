import React, { useState, useCallback } from 'react';
import Icon from './Icon';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  onFileClear: () => void;
  disabled: boolean;
}

const ACCEPTED_MIME_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, selectedFile, onFileClear, disabled }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (file: File) => {
    if (file && ACCEPTED_MIME_TYPES.includes(file.type)) {
      onFileSelect(file);
      setError(null);
    } else {
      setError('Invalid file type. Please upload a JPG, PNG, or PDF.');
    }
  };

  const handleDrag = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, [onFileSelect]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  if (selectedFile) {
    return (
        <div className="relative flex items-center justify-between w-full p-4 text-left bg-tg-secondary-bg border-2 border-primary border-dashed rounded-lg shadow-sm">
            <div className="flex items-center space-x-3 overflow-hidden">
                <Icon name="file" className="w-8 h-8 text-primary flex-shrink-0" />
                <div className="flex flex-col overflow-hidden">
                    <span className="font-medium text-tg-text truncate">{selectedFile.name}</span>
                    <span className="text-sm text-tg-hint">{(selectedFile.size / 1024).toFixed(2)} KB</span>
                </div>
            </div>
            <button onClick={onFileClear} disabled={disabled} className="p-1 text-gray-400 dark:text-gray-500 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 disabled:opacity-50 flex-shrink-0 ml-2">
                <Icon name="close" className="w-5 h-5" />
            </button>
      </div>
    );
  }

  return (
    <div className="w-full">
      <label
        htmlFor="file-upload"
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center w-full h-40 px-4 transition bg-tg-secondary-bg border-2 border-dashed rounded-lg appearance-none cursor-pointer hover:border-gray-400 focus:outline-none ${
          isDragging ? 'border-primary' : 'border-gray-300 dark:border-gray-600'
        }`}
      >
        <div className="flex flex-col items-center space-y-2 text-tg-hint">
            <Icon name="upload" className="w-10 h-10"/>
            <span className="font-medium text-center">
              <span className="text-tg-link">Click to upload</span> or drag and drop
            </span>
            <span className="text-sm">JPG, PNG, or PDF</span>
        </div>
        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleChange} accept={ACCEPTED_MIME_TYPES.join(',')} disabled={disabled}/>
      </label>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default FileUpload;