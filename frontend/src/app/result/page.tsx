import { Suspense } from 'react';
import ResultClient from './ResultClient';

export default async function ResultPage({
  searchParams,
}: {
  searchParams: Promise<{ url?: string }>;
}) {
  const { url } = await searchParams;

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface flex items-center justify-center">
          <p className="text-secondary animate-pulse font-data-value tracking-widest">INITIALIZING...</p>
        </div>
      }
    >
      <ResultClient youtubeUrl={url ?? null} />
    </Suspense>
  );
}
