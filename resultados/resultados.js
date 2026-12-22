(() => {
  const printButton = document.querySelector('[data-print]');
  printButton.hidden = false;
  printButton.addEventListener('click', () => window.print());
  const sorter = document.querySelector('#ordem-capitulos');
  sorter.closest('label').hidden = false;
  sorter.addEventListener('change', () => {
    const list = document.querySelector('.chapter-chart');
    const rows = [...list.children];
    rows.sort((a,b) => sorter.value === 'chapter'
      ? Number(a.dataset.chapterRow)-Number(b.dataset.chapterRow)
      : Number(b.dataset.count)-Number(a.dataset.count) || Number(a.dataset.chapterRow)-Number(b.dataset.chapterRow));
    list.append(...rows);
  });
  document.querySelectorAll('[data-open-chapter]').forEach(button => button.addEventListener('click', () => {
    const details = document.querySelector(`#capitulo-${button.dataset.openChapter}`);
    details.open = true;
    history.replaceState(null,'',`#capitulo-${button.dataset.openChapter}`);
    details.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
    details.querySelector('summary').focus({preventScroll:true});
  }));
  const expand = document.querySelector('#expandir-todos');
  const allDetails = [...document.querySelectorAll('.chapter-result')];
  expand.hidden = false;
  function syncExpand(){expand.textContent=allDetails.every(d=>d.open)?'Fechar todos os capítulos':'Abrir todos os capítulos';}
  expand.addEventListener('click', () => {
    const open = !allDetails.every(d=>d.open);
    allDetails.forEach(d=>{d.open=open;});
    syncExpand();
  });
  allDetails.forEach(d=>d.addEventListener('toggle',syncExpand));
  let priorStates=[];
  window.addEventListener('beforeprint',()=>{
    const details=[...document.querySelectorAll('details')];
    priorStates=details.map(d=>d.open);details.forEach(d=>{d.open=true;});
  });
  window.addEventListener('afterprint',()=>{
    document.querySelectorAll('details').forEach((d,i)=>{d.open=priorStates[i]??false;});
  });
  if(/^#capitulo-\d+$/.test(location.hash)){
    const target=document.getElementById(location.hash.slice(1));
    if(target)target.open=true;
  }
})();
