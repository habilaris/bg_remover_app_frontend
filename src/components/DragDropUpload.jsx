import { useState, useRef } from 'react';
import { Upload, File, AlertCircle } from 'lucide-react';

export default function DragDropUpload({ onFileSelect }) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const ACCEPTED_FORMATS = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

  const validateFile = (file) => {
    if (!ACCEPTED_FORMATS.includes(file.type)) {
      return 'Only JPG, PNG, WebP, and GIF files are accepted.';
    }
    if (file.size > MAX_FILE_SIZE) {
      return 'File size must be less than 10MB.';
    }
    return null;
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    setError('');

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      const validationError = validateFile(file);

      if (validationError) {
        setError(validationError);
        setSelectedFile(null);
      } else {
        setSelectedFile(file);
        onFileSelect(file);
      }
    }
  };

  const handleFileInputChange = (e) => {
    setError('');
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const validationError = validateFile(file);

      if (validationError) {
        setError(validationError);
        setSelectedFile(null);
      } else {
        setSelectedFile(file);
        onFileSelect(file);
      }
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`relative rounded-2xl border-2 border-dashed transition-all duration-300 cursor-pointer overflow-hidden
          ${
            isDragging
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
              : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/50'
          }
          ${error ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : ''}
        `}
      >
        {/* Background gradient effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 dark:from-blue-400/5 dark:to-purple-400/5 pointer-events-none" />

        {/* Content */}
        <div className="relative p-12 text-center">
          <div className="flex justify-center mb-4">
            {selectedFile ? (
              <div className="relative">
                <div className="h-16 w-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center animate-pulse">
                  <File className="h-8 w-8 text-white" />
                </div>
              </div>
            ) : (
              <Upload
                className={`h-16 w-16 transition-all duration-300 ${
                  isDragging
                    ? 'text-blue-500 scale-110'
                    : 'text-gray-400 dark:text-gray-500'
                }`}
              />
            )}
          </div>

          <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            {selectedFile ? 'File Ready!' : 'Upload Your Image'}
          </h3>

          {selectedFile ? (
            <div className="space-y-3">
              <p className="text-sm font-medium text-green-600 dark:text-green-400 flex items-center justify-center gap-2">
                <span className="h-2 w-2 bg-green-600 dark:bg-green-400 rounded-full" />
                {selectedFile.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedFile(null);
                  setError('');
                  if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                  }
                }}
                className="mt-3 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors"
              >
                Choose Different File
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Drag and drop your image here, or{' '}
                <span className="text-blue-500 font-semibold">click to browse</span>
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500">
                Supported formats: JPG, PNG, WebP, GIF (Max 10MB)
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-4 flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept={ACCEPTED_FORMATS.join(',')}
        onChange={handleFileInputChange}
        className="hidden"
        aria-label="Upload image file"
      />
    </div>
  );
}
