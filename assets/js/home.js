// Keep the original image links available on browsers without modal dialogs.
(() => {
  const diagram = document.querySelector('#diagram');
  if (!diagram.showModal) return;
  const citation = document.querySelector('#citation');
  const pan = diagram.querySelector('.pan');
  const large = pan.querySelector('img');
  const zoom = document.querySelector('#zoom');
  const source = document.querySelector('#original');
  const bib = citation.querySelector('code');
  const status = citation.querySelector('[role=status]');
  const save = document.querySelector('#save-bib');

  for (const modal of [diagram, citation]) {
    modal.querySelector('.close').addEventListener('click', () => modal.close());
    modal.addEventListener('click', event => {
      if (event.target === modal) modal.close();
    });
  }

  function setZoom(expanded) {
    pan.classList.toggle('zoomed', expanded);
    zoom.textContent = expanded ? 'Fit image' : 'Zoom in';
    zoom.setAttribute('aria-pressed', String(expanded));
    pan.scrollLeft = 0;
    pan.scrollTop = 0;
  }

  zoom.addEventListener('click', () => setZoom(!pan.classList.contains('zoomed')));
  large.addEventListener('click', event => {
    const rect = large.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const expanded = !pan.classList.contains('zoomed');
    setZoom(expanded);
    if (expanded) {
      pan.scrollLeft = x * large.clientWidth - pan.clientWidth / 2;
      pan.scrollTop = y * large.clientHeight - pan.clientHeight / 2;
    }
  });

  for (const row of document.querySelectorAll('.pub-row')) {
    const name = row.id.toUpperCase();
    const figure = row.querySelector('.figure');
    figure.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      document.querySelector('#figure-title').textContent = name + ' framework';
      large.alt = figure.querySelector('img').alt;
      source.href = large.src = figure.href;
      setZoom(false);
      diagram.showModal();
    });

    const cite = row.querySelector('.cite');
    cite.hidden = false;
    cite.addEventListener('click', () => {
      document.querySelector('#cite-title').textContent = name + ' · BibTeX';
      bib.textContent = row.querySelector('template.bibtex').content.textContent.trim();
      status.textContent = '';
      save.download = row.id + '.bib';
      save.href = 'data:application/x-bibtex;charset=utf-8,' + encodeURIComponent(bib.textContent + '\n');
      citation.showModal();
    });
  }

  document.querySelector('#copy-bib').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(bib.textContent);
      status.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(bib);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Text selected. Use your browser’s Copy command.';
    }
  });
})();
