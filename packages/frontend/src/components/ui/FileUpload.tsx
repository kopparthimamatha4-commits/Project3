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
