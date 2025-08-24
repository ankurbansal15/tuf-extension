(function () {
  if (window.__tufGfgFabInjected) return;
  window.__tufGfgFabInjected = true;

  const existing = document.getElementById("tuf-gfg-fab");
  if (existing) return;

  const fab = document.createElement("button");
  fab.innerText = "GFG 🔗";
  fab.id = "tuf-gfg-fab";
  document.body.appendChild(fab);

  fab.addEventListener("click", () => {
    const titleEl = document.querySelector("h1") || document.querySelector("article h1") || document.querySelector("header h1");
    const title = (titleEl && titleEl.innerText) || document.title || "TakeUForward Problem";

    const MAX_RETRIES = 3;
    let attempt = 0;
    let loading = false;

    const originalLabel = fab.innerText;

    function setLoading(state) {
      loading = state;
      if (state) {
        fab.disabled = true;
        fab.innerText = "Finding...";
      } else {
        fab.disabled = false;
        fab.innerText = originalLabel;
      }
    }

    function fallbackOpen() {
      const searchUrl = `https://www.geeksforgeeks.org/search/?q=${encodeURIComponent(title)}`;
      window.open(searchUrl, "_blank");
    }

    function safeSendMessage(payload) {
      return new Promise((resolve, reject) => {
        if (!chrome.runtime || !chrome.runtime.id) {
          return reject(new Error("Extension runtime not available"));
        }
        let responded = false;
        try {
          chrome.runtime.sendMessage(payload, (response) => {
            responded = true;
            if (chrome.runtime.lastError) {
              return reject(new Error(chrome.runtime.lastError.message || "Unknown runtime error"));
            }
            resolve(response);
          });
        } catch (e) {
          if (!responded) reject(e);
        }
      });
    }

  async function requestUrl() {
      if (loading) return;
      setLoading(true);
      try {
    const response = await safeSendMessage({ action: "findGFG", title, pageUrl: location.href });
        if (response && response.url) {
          const url = response.url.trim();
            if (/^https?:\/\/.+/i.test(url)) {
            window.open(url, "_blank");
          } else {
            console.warn("Model returned non-URL string, falling back to search:", url);
            fallbackOpen();
          }
        } else {
          fallbackOpen();
        }
      } catch (err) {
        const msg = String(err.message || err);
        if (/Extension context invalidated/i.test(msg) && attempt < MAX_RETRIES) {
          attempt++;
          console.warn(`Context invalidated, retry ${attempt}/${MAX_RETRIES}`);
          // brief backoff
          setTimeout(requestUrl, 150 * attempt);
          return;
        }
        console.error("SendMessage failed: ", err);
        fallbackOpen();
      } finally {
        if (!loading) return; // already re-entered for retry
        setLoading(false);
      }
    }

    requestUrl();
  });
})();
