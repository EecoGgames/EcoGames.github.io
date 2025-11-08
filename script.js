// Filtros y búsqueda
document.addEventListener('DOMContentLoaded', ()=>{
  const filters = document.querySelectorAll('.filter');
  const juegos = document.querySelectorAll('.juego');
  const search = document.getElementById('search');

  filters.forEach(btn=> btn.addEventListener('click', ()=>{
    const f = btn.dataset.filter;
    juegos.forEach(j=>{
      if(f==='all') j.style.display='flex';
      else if(!j.classList.contains(f)) j.style.display='none';
      else j.style.display='flex';
    });
  }));

  search.addEventListener('input', ()=>{
    const q = search.value.toLowerCase();
    juegos.forEach(j=>{
      const title = j.querySelector('h3').textContent.toLowerCase();
      j.style.display = title.includes(q) ? 'flex' : 'none';
    });
  });
});
