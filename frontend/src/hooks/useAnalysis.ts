'use client';

import { useEffect, useState } from 'react';
import { AnalyzeResponse } from '@/types/analysis';
import { analyzeVideo } from '@/services/api';

export function useAnalysis(youtubeUrl: string | null) {
  const [data, setData] = useState<AnalyzeResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!youtubeUrl) return;

    let cancelled = false;

    async function runAnalysis() {
      setLoading(true);
      setError(null);
      setData(null);

      try {
        const result = await analyzeVideo(youtubeUrl as string);
        if (!cancelled) setData(result);
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : '분석 중 알 수 없는 오류가 발생했습니다.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void runAnalysis();

    return () => {
      cancelled = true;
    };
  }, [youtubeUrl]);

  return { data, loading, error };
}
