export const pagefindSearch = async (
  query: string,
  maxResults: number = 8,
  verbose = false,
  preload = false
) => {
  try {
    // Check if pagefind is available
    if (!window.pagefind) {
      // Try to reinitialize pagefind
      if (typeof window.reinitPagefind === "function") {
        await window.reinitPagefind();

        // Wait a bit for initialization
        await new Promise(resolve => setTimeout(resolve, 500));

        if (!window.pagefind) {
          throw new Error("Pagefind failed to initialize");
        }
      } else {
        throw new Error("Pagefind not available and cannot be reinitialized");
      }
    }

    if (typeof window.pagefind.search !== "function") {
      throw new Error("Pagefind search not available");
    }

    let searchResults;
    try {
      searchResults = await window.pagefind.search(query, {
        verbose,
      });
    } catch (searchError) {
      const errorMessage = searchError instanceof Error ? searchError.message : String(searchError);
      throw new Error(`Pagefind search failed: ${errorMessage}`);
    }

    if (searchResults === null) {
      throw new Error("Pagefind search returned null - initialization may have failed");
    }

    if (searchResults === undefined) {
      throw new Error("Pagefind search returned undefined");
    }

    if (typeof searchResults !== "object") {
      throw new Error(`Pagefind search returned unexpected type: ${typeof searchResults}`);
    }

    // Check if results property exists
    if (!("results" in searchResults)) {
      throw new Error('Search results missing "results" property');
    }

    if (verbose) {
      // Keep verbose logging for debugging purposes when explicitly requested
    }

    if (!searchResults.results) {
      return [];
    }

    // Filter out any null results and limit results
    const validResults = searchResults.results
      .filter(result => result !== null && result !== undefined)
      .slice(0, maxResults);

    if (validResults.length === 0) {
      return [];
    }

    const detailedResults: PagefindSearchResult[] = [];

    for (const result of validResults) {
      try {
        if (result && typeof result.data === "function") {
          const data: PagefindSearchFragment = await result.data();
          if (data) {
            detailedResults.push({
              ...result,
              data: () => Promise.resolve(data),
            });
          }
        }
      } catch (dataError) {
        // Skip results with data loading errors
      }
    }

    return detailedResults;
  } catch (error) {
    throw error;
  }
};
