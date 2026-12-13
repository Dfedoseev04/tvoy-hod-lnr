'use strict';

document.querySelectorAll('[data-presentation-download]').forEach((button) => {
  button.addEventListener('click', async () => {
    const label = button.textContent;
    button.disabled = true;
    button.textContent = 'Загружаем PPTX…';

    try {
      const base = button.dataset.presentationDownload;
      const parts = await Promise.all([1, 2].map(async (part) => {
        const response = await fetch(`${base}.${part}.bin`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.arrayBuffer();
      }));
      const presentation = new Blob(parts, {
        type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      });
      if (presentation.size !== Number(button.dataset.size)) throw new Error('Incomplete PPTX');

      const url = URL.createObjectURL(presentation);
      const link = document.createElement('a');
      link.href = url;
      link.download = button.dataset.filename;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      button.textContent = label;
    } catch {
      button.textContent = 'Повторить скачивание PPTX';
    } finally {
      button.disabled = false;
    }
  });
});
