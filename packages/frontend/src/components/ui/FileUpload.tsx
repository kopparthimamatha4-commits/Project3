<<<<<<< HEAD
import React, { useRef, useState } from 'react';
import { UploadCloud, File, X } from 'lucide-react';

interface FileUploadProps {
    label?: string;
    onFileSelect: (file: File | null) => void;
    accept?: string;
    error?: string;
    previewUrl?: string; // Initial preview URL
    className?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
    label,
    onFileSelect,
    accept = "image/*",
    error,
    previewUrl: initialPreview,
    className = ''
}) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(initialPreview || null);
    const [fileName, setFileName] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        processFile(file);
    };

    const processFile = (file: File | undefined) => {
        if (file) {
            setFileName(file.name);
            onFileSelect(file);

            // Create preview if image
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onloadend = () => {
                    setPreview(reader.result as string);
                };
                reader.readAsDataURL(file);
            } else {
                setPreview(null);
            }
        } else {
            handleRemove();
        }
    };

    const handleRemove = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        setPreview(null);
        setFileName(null);
        onFileSelect(null);
        if (inputRef.current) inputRef.current.value = '';
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        processFile(file);
    };

    return (
        <div className={`space-y-1.5 ${className}`}>
            {label && <label className="text-sm font-semibold text-slate-700">{label}</label>}

            <div
                className={`
                    relative group cursor-pointer rounded-xl border-2 border-dashed transition-all duration-200
                    flex flex-col items-center justify-center p-6 text-center
                    ${isDragging
                        ? 'border-blue-500 bg-blue-50'
                        : error
                            ? 'border-red-300 bg-red-50 hover:border-red-400'
                            : 'border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-blue-400'
                    }
                `}
                onClick={() => inputRef.current?.click()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <input
                    ref={inputRef}
                    type="file"
                    className="hidden"
                    accept={accept}
                    onChange={handleFileChange}
                />

                {preview ? (
                    <div className="relative w-full flex flex-col items-center">
                        <img
                            src={preview}
                            alt="Preview"
                            className="h-32 w-32 object-cover rounded-full border-4 border-white shadow-md mb-2"
                        />
                        <p className="text-xs text-slate-500 font-medium truncate max-w-[200px]">{fileName}</p>
                        <button
                            onClick={handleRemove}
                            className="absolute -top-2 -right-2 p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors"
                        >
                            <X size={16} />
                        </button>
                    </div>
                ) : fileName ? (
                    <div className="relative w-full flex flex-col items-center">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-lg mb-2">
                            <File size={24} />
                        </div>
                        <p className="text-sm font-medium text-slate-700 truncate max-w-[200px]">{fileName}</p>
                        <button
                            onClick={handleRemove}
                            className="absolute top-0 right-0 p-1 text-slate-400 hover:text-red-500 transition-colors"
                        >
                            <X size={16} />
                        </button>
                    </div>
                ) : (
                    <>
                        <div className={`p-3 rounded-full mb-3 transition-colors ${isDragging ? 'bg-blue-200 text-blue-700' : 'bg-slate-200 text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600'}`}>
                            <UploadCloud size={24} />
                        </div>
                        <p className="text-sm font-medium text-slate-900">Click to upload or drag and drop</p>
                        <p className="text-xs text-slate-500 mt-1">SVG, PNG, JPG or GIF (max. 5MB)</p>
                    </>
                )}
            </div>
            {error && <p className="text-sm text-red-500 font-medium">{error}</p>}
        </div>
    );
};
=======
"use client";

import React, { useState, useRef, DragEvent, ChangeEvent } from 'react';

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  accept?: string;
  maxSizeMB?: number;
  currentFile?: File | null;
  previewUrl?: string;
}

export default function FileUpload({
  onFileSelect,
  accept = "image/*",
  maxSizeMB = 5,
  currentFile = null,
  previewUrl = ""
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): boolean => {
    if (accept) {
      const acceptedTypes = accept.split(',').map(type => type.trim());
      const isValidType = acceptedTypes.some(type => {
        if (type.endsWith('/*')) {
          const baseType = type.replace('/*', '');
          return file.type.startsWith(baseType);
        }
        return file.type === type;
      });

      if (!isValidType) {
        setError(`Please upload a valid file type`);
        return false;
      }
    }

    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setError(`File size must be less than ${maxSizeMB}MB`);
      return false;
    }

    setError("");
    return true;
  };

  const handleFile = (file: File) => {
    if (validateFile(file)) {
      onFileSelect(file);
    }
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileSelect(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setError("");
  };

  return (
    <div className="file-upload-wrapper">
      <div
        className={`upload-zone ${isDragging ? 'dragging' : ''} ${currentFile || previewUrl ? 'has-file' : ''}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileInputChange}
          style={{ display: 'none' }}
        />

        {(currentFile || previewUrl) ? (
          <div className="preview-container">
            {previewUrl && (
              <img src={previewUrl} alt="Preview" className="preview-image" />
            )}
            <div className="file-info">
              <p className="file-name">{currentFile?.name || "Uploaded file"}</p>
              <button className="remove-btn" onClick={handleRemove}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                Remove
              </button>
            </div>
          </div>
        ) : (
          <div className="upload-content">

            <svg className="upload-icon" width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect x="8" y="14" width="32" height="26" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
              <path d="M24 28V18M24 18L20 22M24 18L28 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16 34H32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="18" cy="20" r="1.5" fill="currentColor" />
            </svg>

            <div className="upload-text">
              <p className="primary-text">
                <span className="highlight">Click to upload</span> or drag and drop
              </p>
              <p className="secondary-text">
                {accept.includes('image') ? 'PNG, JPG or JPEG' : 'Supported files'} (max {maxSizeMB}MB)
              </p>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="error-message">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="2" fill="none" />
            <path d="M8 4V8M8 11V11.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          {error}
        </div>
      )}

      <style jsx>{`
        .file-upload-wrapper {
          width: 100%;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .upload-zone {
          border: 2px dashed #E0E0E0;
          border-radius: 12px;
          padding: 32px 24px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background: #FFFFFF;
          position: relative;
        }

        .upload-zone:hover {
          border-color: #20B59A;
          background: #F4F4F4;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(32, 181, 154, 0.1);
        }

        .upload-zone.dragging {
          border-color: #1A3A86;
          background: #F0F4FF;
          box-shadow: 0 8px 20px rgba(26, 58, 134, 0.15);
        }

        .upload-zone.has-file {
          border-style: solid;
          border-color: #20B59A;
          background: #F4F4F4;
        }

        .upload-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .upload-icon {
          color: #1A3A86;
          transition: all 0.3s;
        }

        .upload-zone:hover .upload-icon {
          color: #20B59A;
          transform: scale(1.05);
        }

        .upload-zone.dragging .upload-icon {
          color: #1A3A86;
          transform: scale(1.1);
        }

        .upload-text {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .primary-text {
          font-size: 14px;
          font-weight: 500;
          color: #333333;
          margin: 0;
        }

        .highlight {
          color: #1A3A86;
          font-weight: 600;
        }

        .secondary-text {
          font-size: 12px;
          color: #666666;
          margin: 0;
        }

        .preview-container {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .preview-image {
          width: 64px;
          height: 64px;
          border-radius: 8px;
          object-fit: cover;
          border: 2px solid #E0E0E0;
        }

        .file-info {
          flex: 1;
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .file-name {
          font-size: 14px;
          font-weight: 500;
          color: #333333;
          margin: 0;
          word-break: break-all;
        }

        .remove-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: none;
          border: none;
          color: #DC2626;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          padding: 4px 0;
          transition: all 0.2s;
        }

        .remove-btn:hover {
          color: #B91C1C;
          transform: translateX(2px);
        }

        .error-message {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 12px;
          padding: 12px 16px;
          background: #FEF2F2;
          border: 1px solid #FEE2E2;
          border-radius: 8px;
          color: #DC2626;
          font-size: 13px;
          font-weight: 500;
        }

        .error-message svg {
          flex-shrink: 0;
        }

        @media (max-width: 640px) {
          .upload-zone {
            padding: 24px 16px;
          }

          .upload-icon {
            width: 40px;
            height: 40px;
          }

          .preview-container {
            flex-direction: column;
            text-align: center;
          }

          .file-info {
            text-align: center;
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
}
>>>>>>> origin/feature/all-ui-updates
