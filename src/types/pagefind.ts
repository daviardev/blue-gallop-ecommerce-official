/**
 * parse from pagefind-web-js
 * @see https://github.com/CloudCannon/pagefind/blob/452398009b1243bc759455b9a02e22561a04bf0b/pagefind_web_js/types/index.d.ts#L87-L103
 */
declare global {
  type PagefindSearchOptions = {
    preload?: boolean;
    verbose?: boolean;
    filters?: object;
    sort?: object;
  };

  type PagefindSearchResults = {
    results: PagefindSearchResult[];
    unfilteredResultCount: number;
    filters: Record<string, Record<string, number>>;
    totalFilters: Record<string, Record<string, number>>;
    timings: {
      preload: number;
      search: number;
      total: number;
    };
  };

  type PagefindSearchResult = {
    id: string;
    score: number;
    words: number[];
    data: () => Promise<PagefindSearchFragment>;
  };

  type PagefindSearchFragment = {
    url: string;
    raw_url?: string;
    content: string;
    excerpt: string;
    word_count: number;
    locations: number[];
    filters: Record<string, string[]>;
    meta: Record<string, string>;
  };

  interface Window {
    pagefind?: {
      search: (
        searchVal: string,
        options?: PagefindSearchOptions
      ) => Promise<PagefindSearchResults>;
      init: (options?: { bundlePath?: string; language?: string }) => Promise<void>;
    };
    reinitPagefind?: () => Promise<any>;
  }
}

export type PagefindSearchData = PagefindSearchFragment & {
  id: string;
  score?: number;
};

export type { PagefindSearchOptions };

// Tipos para las diferentes categorías del command palette
export type CommandAction = {
  id: string;
  title: string;
  description?: string;
  icon?: string;
  category: "navigation" | "actions" | "search" | "contact" | "help" | "cart";
  action: () => void | Promise<void>;
  keywords?: string[];
};

export type ContactFormData = {
  email: string;
  message: string;
};
