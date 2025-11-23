import React, { useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { Button } from './ui/button';

interface ImageUploadProps {
  label?: string;
  required?: boolean;
  maxFiles?: number;
  value?: string[];
  onChange?: (files: string[]) => void;
  helpText?: string;
}

export function ImageUpload({ 
  label = "Upload Images",
  required = false,
  maxFiles = 5,
  value = [],
  onChange,
  helpText = "Click to upload or drag and drop images (JPG, PNG, max 5MB each)"
}: ImageUploadProps) {
  const [uploadedFiles, setUploadedFiles] = useState<string[]>(value);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    processFiles(files);
  };

  const processFiles = (files: File[]) => {
    // In a real app, you would upload these to a server and get back URLs
    // For now, we'll create local object URLs for preview
    const newFileUrls: string[] = [];
    
    files.forEach(file => {
      if (uploadedFiles.length + newFileUrls.length >= maxFiles) {
        alert(`Maximum ${maxFiles} images allowed`);
        return;
      }

      // Check file type
      if (!file.type.startsWith('image/')) {
        alert(`${file.name} is not an image file`);
        return;
      }

      // Check file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        alert(`${file.name} is too large. Maximum size is 5MB`);
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      newFileUrls.push(objectUrl);
    });

    const updatedFiles = [...uploadedFiles, ...newFileUrls];
    setUploadedFiles(updatedFiles);
    onChange?.(updatedFiles);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    processFiles(files);
  };

  const removeImage = (index: number) => {
    const updatedFiles = uploadedFiles.filter((_, i) => i !== index);
    setUploadedFiles(updatedFiles);
    onChange?.(updatedFiles);
  };

  return (
    <div className="space-y-3">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      {/* Upload Area */}
      {uploadedFiles.length < maxFiles && (
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer ${
            isDragging 
              ? 'border-blue-500 bg-blue-50' 
              : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => document.getElementById('file-upload-input')?.click()}
        >
          <input
            id="file-upload-input"
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
          
          <div className="flex flex-col items-center">
            <Upload className="h-10 w-10 text-gray-400 mb-3" />
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium text-blue-600">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500">{helpText}</p>
            {maxFiles > 1 && (
              <p className="text-xs text-gray-500 mt-1">
                {uploadedFiles.length} / {maxFiles} images uploaded
              </p>
            )}
          </div>
        </div>
      )}

      {/* Preview Grid */}
      {uploadedFiles.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {uploadedFiles.map((fileUrl, index) => (
            <div key={index} className="relative group">
              <div className="aspect-square rounded-lg border-2 border-gray-200 overflow-hidden bg-gray-50">
                <img
                  src={fileUrl}
                  alt={`Upload ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Remove button */}
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
              >
                <X className="h-4 w-4" />
              </button>
              
              {/* Primary badge for first image */}
              {index === 0 && (
                <div className="absolute bottom-2 left-2 bg-blue-500 text-white text-xs px-2 py-1 rounded">
                  Primary
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* No images message */}
      {uploadedFiles.length === 0 && required && (
        <p className="text-xs text-amber-600">
          At least one image is required
        </p>
      )}
    </div>
  );
}
