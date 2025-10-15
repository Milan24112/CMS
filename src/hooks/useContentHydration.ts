import { useEffect, useState } from 'react';
import { contentHydration } from '../lib/content-hydration';

export function useContentHydration(pagePath: string) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;

    const loadContent = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // CRITICAL FIX: Always force refresh on page load to get latest content
        // This ensures that after a page refresh, we always load the most recent
        // content from the database, not from cache
        const forceRefresh = true;
        console.log('[useContentHydration] Loading content with force refresh:', forceRefresh);

        await contentHydration.hydratePageContent(pagePath, forceRefresh);
      } catch (err) {
        if (mounted) {
          setError(err instanceof Error ? err : new Error('Failed to load content'));
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    loadContent();

    return () => {
      mounted = false;
    };
  }, [pagePath]);

  return { isLoading, error };
}
