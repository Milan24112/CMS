import { CMSContent } from './cms-types';

export interface ContentMap {
  [key: string]: string;
}

export class ContentHydrationService {
  private contentCache: Map<string, ContentMap> = new Map();
  private isHydrating = false;

  async loadPageContent(pagePath: string, forceRefresh = false): Promise<ContentMap> {
    // CRITICAL FIX: Always clear cache when forcing refresh
    if (forceRefresh) {
      console.log(`[CMS] Force refresh: clearing cache for ${pagePath}`);
      this.contentCache.delete(pagePath);
    }

    if (!forceRefresh && this.contentCache.has(pagePath)) {
      console.log(`[CMS] Loading content from cache for: ${pagePath}`);
      return this.contentCache.get(pagePath)!;
    }

    console.log(`[CMS] Fetching fresh content from database for: ${pagePath}`);

    let retries = 3;
    let lastError: Error | null = null;

    while (retries > 0) {
      try {
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
        const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseAnonKey) {
          throw new Error('Supabase environment variables not configured');
        }

        // CRITICAL FIX: Multiple cache busting techniques
        const timestamp = Date.now();
        const random = Math.random().toString(36).substring(7);
        const cacheBuster = `&_t=${timestamp}&_r=${random}`;
        const url = `${supabaseUrl}/rest/v1/cms_content?page_path=eq.${encodeURIComponent(pagePath)}&select=*${cacheBuster}`;

        console.log(`[CMS] Fetching from: ${url}`);

        const response = await fetch(url, {
          headers: {
            'apikey': supabaseAnonKey,
            'Authorization': `Bearer ${supabaseAnonKey}`,
            'Content-Type': 'application/json',
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0'
          },
          cache: 'no-store',
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.error(`[CMS] Failed to load content (${response.status}):`, errorText);
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data: CMSContent[] = await response.json();
        console.log(`[CMS] Loaded ${data.length} content items for ${pagePath}`);

        const contentMap: ContentMap = {};

        data.forEach((item) => {
          contentMap[item.element_id] = item.content_value;
          console.log(`[CMS] Content loaded: ${item.element_id} = ${item.content_value.substring(0, 50)}...`);
        });

        this.contentCache.set(pagePath, contentMap);
        return contentMap;
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        retries--;
        console.warn(`[CMS] Error loading content (${retries} retries left):`, lastError.message);

        if (retries > 0) {
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }
    }

    console.error('[CMS] Failed to load content after all retries:', lastError);
    return {};
  }

  async hydratePageContent(pagePath: string, forceRefresh = false): Promise<void> {
    if (this.isHydrating && !forceRefresh) {
      console.log('[CMS] Hydration already in progress, skipping...');
      return;
    }

    this.isHydrating = true;
    console.log(`[CMS] Starting content hydration for: ${pagePath} (force: ${forceRefresh})`);

    try {
      const contentMap = await this.loadPageContent(pagePath, forceRefresh);
      const elementCount = Object.keys(contentMap).length;

      if (elementCount === 0) {
        console.log('[CMS] No saved content found for this page, using default HTML content');
      } else {
        console.log(`[CMS] Applying ${elementCount} content items to page...`);
      }

      let appliedCount = 0;
      Object.entries(contentMap).forEach(([elementId, content]) => {
        const wasApplied = this.applyContentToElement(elementId, content);
        if (wasApplied) appliedCount++;
      });

      console.log(`[CMS] Content hydration complete: ${appliedCount}/${elementCount} items applied`);
    } catch (error) {
      console.error('[CMS] Error hydrating page content:', error);
    } finally {
      this.isHydrating = false;
    }
  }

  private applyContentToElement(elementId: string, content: string): boolean {
    const element = document.querySelector(`[data-content-key="${elementId}"]`);

    if (!element) {
      console.warn(`[CMS] Element not found for content key: ${elementId}`);
      return false;
    }

    try {
      if (element.tagName === 'IMG') {
        (element as HTMLImageElement).src = content;
        console.log(`[CMS] Applied image content to: ${elementId}`);
      } else {
        (element as HTMLElement).innerHTML = content;
        console.log(`[CMS] Applied text content to: ${elementId}`);
      }
      return true;
    } catch (error) {
      console.error(`[CMS] Failed to apply content to element ${elementId}:`, error);
      return false;
    }
  }

  hydrateElement(element: HTMLElement, contentKey: string, content: string): void {
    element.setAttribute('data-content-key', contentKey);

    if (element.tagName === 'IMG') {
      (element as HTMLImageElement).src = content;
    } else {
      element.innerHTML = content;
    }
  }

  clearCache(): void {
    this.contentCache.clear();
  }

  invalidatePage(pagePath: string): void {
    console.log(`[CMS] Invalidating cache for: ${pagePath}`);
    this.contentCache.delete(pagePath);
  }

  hasCache(pagePath: string): boolean {
    return this.contentCache.has(pagePath);
  }

  async forceReload(pagePath: string): Promise<void> {
    console.log(`[CMS] Force reloading content for: ${pagePath}`);
    this.invalidatePage(pagePath);
    await this.hydratePageContent(pagePath, true);
  }

  static getInstance(): ContentHydrationService {
    if (!(window as any).__contentHydration) {
      (window as any).__contentHydration = new ContentHydrationService();
    }
    return (window as any).__contentHydration;
  }
}

export const contentHydration = ContentHydrationService.getInstance();
