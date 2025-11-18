
// Smooth scrollspy highlighting
const links = [...document.querySelectorAll('#topnav a[data-target]')];
const sections = [...document.querySelectorAll('section[data-id]')];
const setActive = id => {
  links.forEach(a => a.classList.toggle('active', a.dataset.target === id));
};
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const id = e.target.getAttribute('data-id');
      setActive(id);
    }
  });
},{ threshold: 0.5 });
sections.forEach(sec => io.observe(sec));

// Reveal cards/blocks on scroll
const reveal = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('show','revealed'); }
  });
},{ threshold: 0.18 });
document.querySelectorAll('.reveal, .card').forEach(el=>reveal.observe(el));

// References modal
const modal = document.getElementById('refsModal');
document.getElementById('openRefs').addEventListener('click', ()=> modal.classList.remove('hidden'));
document.getElementById('closeRefs').addEventListener('click', ()=> modal.classList.add('hidden'));
modal.querySelector('.modal-backdrop').addEventListener('click', ()=> modal.classList.add('hidden'));
