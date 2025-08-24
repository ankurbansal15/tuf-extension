// Simple deterministic mapper: Build a GFG search URL from a TUF page slug.
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "findGFG") {
    const pageUrl = message.pageUrl || sender?.url || "";
    const fallbackTitle = message.title || "";

    function extractSlug(urlStr) {
      try {
        const u = new URL(urlStr);
        const parts = u.pathname.split('/').filter(Boolean);
        if (!parts.length) return "";
        // prefer last non-generic segment
        for (let i = parts.length - 1; i >= 0; i--) {
          const seg = parts[i];
          if (seg && !/^(data-structure|arrays|linked-list|graph|tree|binary|dp|dynamic-programming)$/i.test(seg)) {
            return seg;
          }
        }
        return parts[parts.length - 1];
      } catch (_) {
        return "";
      }
    }

    function wordsFromSlug(slug) {
      return slug
        .replace(/\.html?$/i, '')
        .replace(/[^a-z0-9-]/gi, '-')
        .split('-')
        .filter(Boolean)
        .map(w => w.toLowerCase());
    }

    function refineWords(words) {
      if (!words.length) return words;
      const leadingDrop = new Set(["find","print","check","determine","given","write","count","return"]);
      const articles = new Set(["the","a","an"]);
      // Remove leading action words
      while (words.length && leadingDrop.has(words[0])) words.shift();
      // Remove a single leading article after action removal
      if (words.length && articles.has(words[0])) words.shift();
      return words;
    }

    let slug = extractSlug(pageUrl);
    let words = slug ? refineWords(wordsFromSlug(slug)) : [];

    if (!words.length && fallbackTitle) {
      words = refineWords(
        fallbackTitle
          .toLowerCase()
          .replace(/[^a-z0-9 ]+/g, ' ')
          .split(/\s+/)
          .filter(Boolean)
      );
    }

    // Fallback phrase if still empty
    const phrase = words.length ? words.join(' ') : 'data structure problem';
    const finalQuery = phrase + ' practice';
    const searchUrl = 'https://www.geeksforgeeks.org/search/?gq=' + encodeURIComponent(finalQuery);

    sendResponse({ url: searchUrl });
    return true; // async safe (though sync here)
  }
});
