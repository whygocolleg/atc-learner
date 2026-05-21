'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AnalyzeForm() {
  const [url, setUrl] = useState('');
  const [validationError, setValidationError] = useState('');
  const router = useRouter();

  const handleSubmit = () => {
    const trimmed = url.trim();
    if (!trimmed) {
      setValidationError('유튜브 URL을 입력해 주세요.');
      return;
    }
    if (!trimmed.includes('youtube.com') && !trimmed.includes('youtu.be')) {
      setValidationError('youtube.com 또는 youtu.be URL만 지원합니다.');
      return;
    }
    setValidationError('');
    router.push(`/result?url=${encodeURIComponent(trimmed)}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <>
      <div className="glass-panel p-2 rounded-xl flex flex-col md:flex-row items-center gap-2 max-w-2xl mx-auto shadow-2xl">
        <div className="flex-1 flex items-center px-4 w-full">
          <span className="material-symbols-outlined text-primary/60 mr-3">link</span>
          <input
            className="bg-transparent border-none text-white w-full focus:ring-0 placeholder:text-on-surface-variant/40 py-3"
            placeholder="Paste YouTube URL (e.g., VASAviation, LiveATC)"
            type="url"
            value={url}
            onChange={e => setUrl(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>
        <button
          onClick={handleSubmit}
          className="w-full md:w-auto px-8 py-3 bg-primary-container text-on-primary-container font-bold rounded-lg transition-all active:scale-95 glow-primary whitespace-nowrap"
        >
          Generate Visualization
        </button>
      </div>
      {validationError && (
        <p className="mt-2 text-error text-sm text-center">{validationError}</p>
      )}
    </>
  );
}
