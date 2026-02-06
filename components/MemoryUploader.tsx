
import React, { useRef, useState } from 'react';
import { Memory, MemoryType } from '../types';

interface MemoryUploaderProps {
  onUpload: (memory: Memory) => void;
}

const MemoryUploader: React.FC<MemoryUploaderProps> = ({ onUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();

      reader.onload = async (event) => {
        const result = event.target?.result;
        if (typeof result === 'string') {
          const base64Content = result.split(',')[1];
          let type = MemoryType.TEXT;
          
          if (file.type.startsWith('image/')) type = MemoryType.IMAGE;
          else if (file.type.startsWith('audio/')) type = MemoryType.AUDIO;
          else if (file.type === 'application/pdf') type = MemoryType.PDF;

          const newMemory: Memory = {
            id: Math.random().toString(36).substr(2, 9),
            type,
            content: base64Content,
            fileName: file.name,
            mimeType: file.type,
            timestamp: Date.now(),
          };
          onUpload(newMemory);
        }
      };

      if (file.type.startsWith('text/') || file.type === 'application/json') {
        reader.readAsText(file); // This would need adjustment to base64 if Gemini expects it, but our logic handles text
      } else {
        reader.readAsDataURL(file);
      }
    }
    setIsUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="p-8 border-2 border-dashed border-indigo-200 rounded-3xl bg-white shadow-sm hover:border-indigo-400 transition-all group relative overflow-hidden">
      <div className="absolute inset-0 bg-indigo-50 opacity-0 group-hover:opacity-10 transition-opacity"></div>
      <div className="relative flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
          </svg>
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-800">Upload Life Data</h3>
          <p className="text-sm text-gray-500 max-w-xs mx-auto">
            Drop photos, voice notes, chat exports, or journals to reveal your patterns.
          </p>
        </div>
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="px-6 py-2.5 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 active:scale-95 transition-all shadow-md hover:shadow-lg disabled:bg-gray-400"
        >
          {isUploading ? 'Processing...' : 'Select Files'}
        </button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          multiple
          className="hidden"
          accept="image/*,audio/*,application/pdf,text/plain,application/json"
        />
        <div className="flex gap-4 pt-2">
            <span className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600">JPG/PNG</span>
            <span className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600">MP3/WAV</span>
            <span className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600">PDF/TXT</span>
        </div>
      </div>
    </div>
  );
};

export default MemoryUploader;
