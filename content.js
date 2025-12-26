(function () {
  if (window.__tufGfgEnhanced) return;
  window.__tufGfgEnhanced = true;

  // ---- Table enhancement: add 10th column with GFG search buttons ----
  function enhanceTables() {
    const tables = document.querySelectorAll('table:not([data-tuf-gfg-enhanced])');
    tables.forEach(table => {
      try {
        if (!table || typeof table.setAttribute !== 'function') return; // guard
        // Determine column count from first row (thead preferred else tbody)
        const headerRow = table.tHead ? table.tHead.rows[0] : table.querySelector('tr');
        if (!headerRow) return;
        const colCount = headerRow.cells.length;
        if (colCount !== 9) return; // only target tables with exactly 9 columns originally

        // Mark processed
  try { table.setAttribute('data-tuf-gfg-enhanced','1'); } catch(e) { /* ignore */ }

        // Add header cell at 7th position (index 6)
        const th = document.createElement('th');
        th.textContent = 'GFG';
        th.style.whiteSpace = 'nowrap';
        if (headerRow.cells.length >= 6) {
          headerRow.insertBefore(th, headerRow.cells[6]);
        } else {
          headerRow.appendChild(th);
        }

        // Process body rows
        const bodyRows = table.tBodies.length ? Array.from(table.tBodies).flatMap(tb=>Array.from(tb.rows)) : Array.from(table.querySelectorAll('tr'));
        bodyRows.forEach((row, idx) => {
          if (row === headerRow) return; // skip header if no thead
          if (row.cells.length !== colCount) return; // ensure consistent rows
          // Question name is in the 2nd column (index 1)
          const nameCell = row.cells[1];
          if (!nameCell) return;
          const questionName = nameCell.innerText.trim();
          const td = document.createElement('td');
          td.style.textAlign = 'center';
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.title = 'Open GFG search for "' + questionName + '"';
          btn.className = 'tuf-gfg-table-btn';
          // Minimal styling to preserve table spacing
          btn.style.cursor = 'pointer';
          btn.style.padding = '4px 8px';
          btn.style.display = 'inline-block';
          btn.style.background = '#0f9d58';
          btn.style.color = '#fff';
          btn.style.fontWeight = '700';
          btn.style.fontFamily = 'inherit';
          btn.style.fontSize = '12px';
          btn.style.lineHeight = '1';
          btn.style.border = 'none';
          btn.style.borderRadius = '4px';
          btn.style.boxShadow = '0 1px 2px rgba(0,0,0,0.15)';
          btn.style.transition = 'background .2s';
          btn.textContent = 'GFG';
          btn.onmouseenter = () => btn.style.background = '#0b7d46';
          btn.onmouseleave = () => btn.style.background = '#0f9d58';
          btn.setAttribute('aria-label','Open GFG search for ' + questionName);
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const q = questionName + ' practice';
            const url = 'https://www.geeksforgeeks.org/search/?gq=' + encodeURIComponent(q);
            window.open(url, '_blank');
          });
          td.appendChild(btn);
          if (row.cells.length >= 6) {
            row.insertBefore(td, row.cells[6]);
          } else {
            row.appendChild(td);
          }
        });
      } catch (e) {
        console.warn('Table enhancement failed', e);
      }
    });
  }

  // Initial run and observe mutations for dynamically loaded tables
  enhanceTables();
  const mo = new MutationObserver(() => enhanceTables());
  mo.observe(document.documentElement, { childList: true, subtree: true });
})();
