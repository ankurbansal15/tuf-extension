
# TakeUForward → GFG Link Finder (Chrome Extension)

Adds a floating button on TakeUForward problem pages. When clicked, it uses Google Gemini to return the most relevant GeeksforGeeks practice/problem link and opens it in a new tab.

## Setup

1. Get a Google Gemini API key from Google AI Studio.
2. Replace the placeholder in `background.js`:
   ```js
   const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY";
   ```
   Or open the extension popup and save your key (stored with `chrome.storage.sync`), then modify the code to read from storage if needed.
3. Go to `chrome://extensions`, turn on **Developer mode**, click **Load unpacked**, and select the `tuf-gfg-extension` folder.
4. Navigate to a TakeUForward problem page (e.g., find-the-largest-element-in-an-array) and click **GFG 🔗** at the bottom-right.

## Notes
- The extension extracts the page title (`<h1>`) and prompts Gemini to output only a single URL.
- You can improve accuracy by expanding the prompt with more page context or curated mappings (cache).
