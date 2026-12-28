(() => {
  const dataElement = document.querySelector('#chapter-data');
  const chapters = JSON.parse(dataElement.textContent);
  const base = dataElement.dataset.campaignBase || '../';
  const choices = [...document.querySelectorAll('[data-chapter]')];
  const number = document.querySelector('#tema-numero');
  const title = document.querySelector('#tema-titulo');
  const text = document.querySelector('#tema-texto');
  const link = document.querySelector('#tema-link');

  function chooseChapter(id) {
    const chapter = chapters.find(item => item.id === id);
    if (!chapter) return;
    choices.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.chapter) === id)));
    number.textContent = `Capítulo ${chapter.id}`;
    title.textContent = chapter.title;
    text.textContent = chapter.summary;
    link.href = `${base}c${chapter.id}/index.html`;
  }

  choices.forEach(button => {
    button.addEventListener('click', () => {
      chooseChapter(Number(button.dataset.chapter));
      if (matchMedia('(max-width: 600px)').matches) {
        document.querySelector('#leitura-do-tema').scrollIntoView({
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          block: 'nearest'
        });
      }
    });
    button.addEventListener('keydown', event => {
      const current = choices.indexOf(button);
      let target;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') target = (current + 1) % choices.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') target = (current - 1 + choices.length) % choices.length;
      if (event.key === 'Home') target = 0;
      if (event.key === 'End') target = choices.length - 1;
      if (target === undefined) return;
      event.preventDefault();
      choices[target].focus();
      chooseChapter(Number(choices[target].dataset.chapter));
    });
  });

  const voicePages = [...document.querySelectorAll('[data-voice-page]')];
  const voicesMore = document.querySelector('#abrir-vozes');
  const voicesBack = document.querySelector('#voltar-vozes');
  let voicePage = 0;
  document.querySelector('.voices-navigation').hidden = false;
  function showVoices(page) {
    const focusedButton = document.activeElement;
    voicePage = Math.max(0, Math.min(page, voicePages.length - 1));
    voicePages.forEach((group, index) => { group.hidden = index !== voicePage; });
    voicesBack.hidden = voicePage === 0;
    voicesMore.hidden = voicePage === voicePages.length - 1;
    if (focusedButton.hidden) (voicesMore.hidden ? voicesBack : voicesMore).focus();
    document.querySelector('#vozes-titulo').scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: matchMedia('(max-width: 600px)').matches ? 'start' : 'nearest'
    });
  }
  voicesMore.addEventListener('click', () => showVoices(voicePage + 1));
  voicesBack.addEventListener('click', () => showVoices(voicePage - 1));
  const countLine = document.querySelector('#palavra-contagem');
  const cloudWords = [...document.querySelectorAll('[data-cloud-word]')];
  cloudWords.forEach(button => button.addEventListener('click', () => {
    cloudWords.forEach(word => word.classList.toggle('selected-word', word === button));
    countLine.textContent = '“' + button.dataset.cloudWord + '” apareceu ' + button.dataset.wordCount + ' vezes nas respostas.';
  }));
})();
