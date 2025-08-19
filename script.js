// ===== Tabs (Learn page) =====
const tabs = document.querySelectorAll('.tab');
const categories = document.querySelectorAll('.category');
tabs.forEach(tab=>{
  tab.addEventListener('click',()=>{
    tabs.forEach(t=>t.classList.remove('active'));
    tab.classList.add('active');
    const id = tab.getAttribute('data-tab');
    categories.forEach(c=>c.classList.toggle('show', c.id===id));
    // reset search when switching
    const s = document.getElementById('search'); if(s) s.value='';
    filterAnimals('');
  });
});

// ===== Search Filter =====
const search = document.getElementById('search');
function filterAnimals(query){
  document.querySelectorAll('.animal').forEach(card=>{
    const name = (card.dataset.name || '').toLowerCase();
    card.style.display = name.includes(query.toLowerCase()) ? '' : 'none';
  });
}
if(search){
  search.addEventListener('input', e=>filterAnimals(e.target.value));
}

// ===== Modal (More button) =====
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalNotes = document.getElementById('modal-notes');
function openModal(title, img, notes){
  modalTitle.textContent = title;
  modalImg.src = img;
  modalImg.alt = title;
  modalNotes.textContent = notes;
  modal.classList.add('show');
}
function closeModal(){ modal.classList.remove('show'); }
document.addEventListener('click', (e)=>{
  if(e.target.classList.contains('open-modal')){
    const card = e.target.closest('.animal');
    openModal(card.dataset.name, card.dataset.img, card.dataset.notes);
  }
  if(e.target.classList.contains('close-modal') || e.target === modal){
    closeModal();
  }
});

// ===== Counters (Why page) =====
const counters = document.querySelectorAll('.counter');
const animateCounter = (el)=>{
  const target = +el.dataset.target;
  let value = 0;
  const step = Math.max(1, Math.floor(target/200));
  const tick = ()=>{
    value += step;
    if(value >= target){ el.textContent = target.toLocaleString(); }
    else { el.textContent = value.toLocaleString(); requestAnimationFrame(tick); }
  };
  tick();
};
// Trigger when in view
const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const c = e.target.querySelector('.counter');
      if(c && !c.dataset.done){ animateCounter(c); c.dataset.done = '1'; }
    }
  });
},{threshold:.4});
document.querySelectorAll('.stat').forEach(s=>io.observe(s));

// ===== Feedback form =====
const form = document.getElementById('feedbackForm');
if(form){
  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    if(!form.checkValidity()){ alert('Please fill all required fields.'); return; }
    document.getElementById('thanks').hidden = false;
    form.reset();
  });
}


// CAROUSEL FUNCTIONALITY
let slides = document.querySelectorAll(".slide");
let currentIndex = 0;

document.querySelector(".next").addEventListener("click", () => {
  slides[currentIndex].classList.remove("active");
  currentIndex = (currentIndex + 1) % slides.length;
  slides[currentIndex].classList.add("active");
});

document.querySelector(".prev").addEventListener("click", () => {
  slides[currentIndex].classList.remove("active");
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  slides[currentIndex].classList.add("active");
});

// AUTO SLIDE
setInterval(() => {
  slides[currentIndex].classList.remove("active");
  currentIndex = (currentIndex + 1) % slides.length;
  slides[currentIndex].classList.add("active");
}, 4000);
