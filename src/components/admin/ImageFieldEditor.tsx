import React, { useRef, useState } from 'react';
import { RotateCcw, Upload } from 'lucide-react';
import { ResilientImage } from '../ResilientImage';

interface ImageFieldEditorProps {
  label: string;
  description?: string;
  value: string;
  defaultValue: string;
  aspectClass?: string;
  onChange: (nextUrlOrBase64: string) => void;
}

function compressImageFileToBase64(file: File, maxDimension = 1400): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('파일을 읽지 못했습니다.'));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const compressed = canvas.toDataURL('image/jpeg', 0.82);
        resolve(compressed);
      };
      img.onerror = () => reject(new Error('유효한 이미지 파일이 아닙니다.'));
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function ImageFieldEditor({
  label,
  description,
  value,
  defaultValue,
  aspectClass = 'aspect-[16/9]',
  onChange,
}: ImageFieldEditorProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadError, setUploadError] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    if (!file.type.startsWith('image/')) {
      setUploadError('이미지 파일(JPG, PNG, WEBP 등)만 업로드할 수 있습니다.');
      return;
    }
    setUploading(true);
    try {
      const base64 = await compressImageFileToBase64(file);
      onChange(base64);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : '이미지 변환 중 오류가 발생했습니다.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[13px] font-semibold text-slate-800">{label}</p>
          {description && <p className="text-[12px] text-slate-500 mt-0.5">{description}</p>}
        </div>
        <button
          type="button"
          onClick={() => onChange(defaultValue)}
          className="inline-flex items-center gap-1 px-2.5 py-1 text-[12px] font-medium text-slate-600 border border-slate-200 rounded hover:bg-slate-50 whitespace-nowrap cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>기본 이미지</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
        <div
          className={`sm:col-span-5 rounded-md overflow-hidden border border-slate-200 bg-slate-100 ${aspectClass}`}
        >
          <ResilientImage
            src={value}
            alt={label}
            className="w-full h-full object-cover"
            fallbackLabel={label}
          />
        </div>

        <div className="sm:col-span-7 space-y-2.5">
          <div>
            <label className="block text-[12px] text-slate-500 mb-1">
              이미지 URL 직접 입력
            </label>
            <input
              type="text"
              value={value.startsWith('data:image/') ? '' : value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={
                value.startsWith('data:image/')
                  ? '로컬 이미지가 Base64로 업로드되었습니다 (URL 입력 시 대체됨)'
                  : 'https://... 또는 /src/assets/...'
              }
              className="w-full px-3 py-2 text-[13px] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-slate-700"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-semibold text-slate-800 bg-slate-100 border border-slate-300 rounded-md hover:bg-slate-200/70 transition-colors cursor-pointer disabled:opacity-60"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{uploading ? '이미지 최적화 중...' : '내 PC에서 이미지 업로드'}</span>
            </button>
            {value.startsWith('data:image/') && (
              <span className="text-[12px] text-emerald-700 font-medium">
                로컬 이미지 적용됨
              </span>
            )}
          </div>

          {uploadError && <p className="text-[12px] text-red-600">{uploadError}</p>}
        </div>
      </div>
    </div>
  );
}
