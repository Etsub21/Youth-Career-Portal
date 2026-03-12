// Sample jobs data (expanded with Ethiopian cities)
const jobs = [
  {id:1, title:'Junior Web Developer', company:'BrightStart ET', location:'Addis Ababa', category:'Technology', skills:['HTML','CSS','JS'], desc:'Entry-level web developer role for eager learners.'},
  {id:2, title:'Marketing Assistant', company:'MarketWise ET', location:'Adama', category:'business', skills:['social media','copywriting','analytics'], desc:'Support marketing campaigns for local businesses.'},
  {id:3, title:'Healthcare Assistant Trainee', company:'CarePlus ET', location:'Bahir Dar', category:'health', skills:['compassion','organization','basic-first-aid'], desc:'Support staff at a community health center.'},
  {id:4, title:'Teaching Assistant', company:'LearnUp ET', location:'Gondar', category:'education', skills:['communication','tutoring','lesson-planning'], desc:'Assist classroom teachers and help learners.'},
  {id:5, title:'Data Support Intern', company:'DataLite ET', location:'Mekelle', category:'Technology', skills:['excel','sql','data-cleaning'], desc:'Support data team with entry-level analysis tasks.'},
  {id:6, title:'Agriculture Field Officer (Trainee)', company:'AgriGrowth', location:'Jimma', category:'agriculture', skills:['field-surveys','crop-knowledge'], desc:'Work with smallholder farmers on crop extension activities.'},
  {id:7, title:'Hospitality Front Desk', company:'StayWell Hotels', location:'Dire Dawa', category:'hospitality', skills:['customer-service','reservation-systems'], desc:'Front desk role at a mid-size hotel.'},
  {id:8, title:'Community Outreach Coordinator (Intern)', company:'Hope NGO', location:'Harar', category:'NGO', skills:['community-engagement','event-planning'], desc:'Coordinate outreach and volunteer programs.'},
  {id:9, title:'Junior Accountant', company:'FinServe ET', location:'Hawassa', category:'business', skills:['bookkeeping','excel'], desc:'Assist with accounts payable and basic bookkeeping.'},
  {id:10, title:'Laboratory Assistant Trainee', company:'MedLab ET', location:'Dessie', category:'health', skills:['sample-handling','record-keeping'], desc:'Support lab Technologynicians with sample processing.'},
  {id:11, title:'English Language Tutor', company:'TutorNow', location:'Jijiga', category:'education', skills:['english','lesson-planning'], desc:'Provide conversational English tutoring to youth.'},
  {id:12, title:'Supply Chain Assistant', company:'LogiLink', location:'Dilla', category:'business', skills:['inventory','logistics'], desc:'Support local supply chain and inventory tasks.'}
];

const jobListEl = document.getElementById('job-list');
const catEl = document.getElementById('filter-category');
const locEl = document.getElementById('filter-location');
const searchEl = document.getElementById('search-key');
const paginationEl = document.getElementById('pagination');
const prevPageBtn = document.getElementById('prev-page');
const nextPageBtn = document.getElementById('next-page');
const pageNumbersEl = document.getElementById('page-numbers');

let currentPage = 1;
let pageSize = 6; // jobs per page

function unique(values){return [...new Set(values)]}

function populateFilters(){
  const cats = unique(jobs.map(j=>j.category));
  cats.forEach(c=>{const opt=document.createElement('option');opt.value=c;opt.textContent=c;catEl.appendChild(opt)});
  const locs = unique(jobs.map(j=>j.location));
  locs.forEach(l=>{const opt=document.createElement('option');opt.value=l;opt.textContent=l;locEl.appendChild(opt)});
}

function renderJobs(){
  const q = searchEl.value.trim().toLowerCase();
  const cat = catEl.value; const loc = locEl.value;
  jobListEl.innerHTML='';
  const filtered = jobs.filter(j=>{
    if(cat && j.category!==cat) return false;
    if(loc && j.location!==loc) return false;
    if(q){
      return j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.skills.join(' ').toLowerCase().includes(q);
    }
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if(currentPage > totalPages) currentPage = totalPages;

  if(!filtered.length){ jobListEl.innerHTML='<p>No jobs found.</p>'; renderPagination(total); return }

  const start = (currentPage - 1) * pageSize;
  const paged = filtered.slice(start, start + pageSize);

  paged.forEach(j=>{
    const card=document.createElement('article');card.className='job-card';
    card.innerHTML=`<h4>${j.title}</h4><div class="job-meta">${j.company} • ${j.location} • ${j.category}</div><p>${j.desc}</p><div style="margin-top:.5rem"><button class="btn apply" data-id="${j.id}">Apply</button> <button class="btn secondary save" data-id="${j.id}">Save</button></div>`;
    jobListEl.appendChild(card);
  });

  renderPagination(total);
}

function renderPagination(totalItems){
  if(!pageNumbersEl || !prevPageBtn || !nextPageBtn) return;
  const pages = Math.max(1, Math.ceil(totalItems / pageSize));
  pageNumbersEl.innerHTML = '';
  for(let i=1;i<=pages;i++){
    const b = document.createElement('button');
    b.className = 'btn page-btn' + (i===currentPage? ' active':'');
    b.dataset.page = i;
    b.textContent = i;
    pageNumbersEl.appendChild(b);
  }
  prevPageBtn.disabled = currentPage <= 1;
  nextPageBtn.disabled = currentPage >= pages;
  paginationEl.style.display = pages > 1 ? 'flex' : 'none';
}

// Modal apply
const modal = document.getElementById('apply-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const closeModal = document.getElementById('close-modal');
const applyForm = document.getElementById('apply-form');
let currentJobId = null;

document.addEventListener('click', e=>{
  if(e.target.matches('.apply')){
    const id = +e.target.dataset.id; currentJobId=id; const job = jobs.find(x=>x.id===id);
    modalTitle.textContent = `Apply — ${job.title}`;
    modalBody.textContent = `${job.company} • ${job.location}`;
    modal.setAttribute('aria-hidden','false');
  }
  if(e.target.matches('.save')){
    const id = +e.target.dataset.id; saveJob(id); e.target.textContent='Saved';
  }
});

closeModal.addEventListener('click', ()=>modal.setAttribute('aria-hidden','true'));
applyForm.addEventListener('submit', e=>{
  e.preventDefault(); alert('Application submitted (demo).'); modal.setAttribute('aria-hidden','true'); applyForm.reset();
});

function saveJob(id){
  const saved = JSON.parse(localStorage.getItem('savedJobs')||'[]');
  if(!saved.includes(id)){ saved.push(id); localStorage.setItem('savedJobs',JSON.stringify(saved)); }
}

// Guidance quiz
const quizForm = document.getElementById('quiz-form');
const guidanceResult = document.getElementById('guidance-result');

quizForm.addEventListener('submit', e=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(quizForm).entries());
  const advice = [];
  if(data.sector==='tech') advice.push('Consider free coding bootcamps and build simple projects.');
  if(data.sector==='health') advice.push('Look for volunteer roles in clinics to gain exposure.');
  if(data.level==='student') advice.push('Apply for internships and campus opportunities.');
  if(data.workStyle==='team') advice.push('Focus on communication and collaboration skills.');
  guidanceResult.textContent = advice.join(' ');
});

  // Interview Prep feature
  const showTipsBtn = document.getElementById('show-tips');
  const startMockBtn = document.getElementById('start-mock');
  const interviewTipsEl = document.getElementById('interview-tips');
  const interviewArea = document.getElementById('interview-area');
  const interviewQuestionEl = document.getElementById('interview-question');
  const interviewAnswerEl = document.getElementById('interview-answer');
  const checkAnswerBtn = document.getElementById('check-answer');
  const nextQuestionBtn = document.getElementById('next-question');
  const interviewFeedbackEl = document.getElementById('interview-feedback');

  const interviewQuestions = [
    {q:'Tell me about yourself. (30–60 seconds)', a:'Give a brief summary of your education, relevant experience, and one or two strengths. End with why you are excited about this role.'},
    {q:'Why do you want to work for our organization?', a:'Show you researched the organization; mention mission, projects or values that align with you and how your skills fit.'},
    {q:'Describe a time you solved a problem as part of a team.', a:'Use STAR: Situation, Task, Action, Result — focus on your contribution and the positive outcome.'},
    {q:'What are your strengths and weaknesses?', a:'Pick 2–3 strengths with examples. For a weakness, mention steps you are taking to improve.'},
    {q:'How do you handle tight deadlines?', a:'Explain prioritization, communication, and examples of meeting deadlines while maintaining quality.'},
    {q:'Give an example of when you showed initiative.', a:'Describe a concrete action you took without being asked and the impact it had.'},
    {q:'Where do you see yourself in two years?', a:'Be realistic: express desire to grow, learn, and take on more responsibility related to the role.'},
    {q:'Do you have any questions for us?', a:'Ask about team structure, success measures for the role, or next steps — avoid salary as first question.'}
  ];

  let interviewIndex = 0;

  function toggleTips(){
    if(!interviewTipsEl) return;
    const shown = !interviewTipsEl.hidden;
    interviewTipsEl.hidden = shown;
  }

  function startMock(){
    if(!interviewArea) return;
    interviewIndex = 0; interviewFeedbackEl.textContent=''; interviewAnswerEl.value='';
    interviewArea.hidden = false; interviewTipsEl.hidden = true;
    showInterviewQuestion();
  }

  function showInterviewQuestion(){
    const item = interviewQuestions[interviewIndex];
    if(!item){ interviewQuestionEl.textContent='No more questions.'; return }
    interviewQuestionEl.textContent = item.q;
    interviewAnswerEl.value = '';
    interviewFeedbackEl.textContent = '';
  }

  function checkAnswer(){
    const sample = interviewQuestions[interviewIndex].a;
    const user = interviewAnswerEl.value.trim();
    let feedback = 'Suggested answer:\n' + sample;
    if(user.length < 20) feedback = 'Try to give a more detailed answer.\n\n' + feedback;
    interviewFeedbackEl.textContent = feedback;
  }

  function nextInterview(){
    interviewIndex = (interviewIndex + 1) % interviewQuestions.length;
    showInterviewQuestion();
  }

  if(showTipsBtn) showTipsBtn.addEventListener('click', toggleTips);
  if(startMockBtn) startMockBtn.addEventListener('click', startMock);
  if(checkAnswerBtn) checkAnswerBtn.addEventListener('click', checkAnswer);
  if(nextQuestionBtn) nextQuestionBtn.addEventListener('click', nextInterview);

// Init
populateFilters(); renderJobs();

// filters
searchEl.addEventListener('input', ()=>{ currentPage = 1; renderJobs(); });
catEl.addEventListener('change', ()=>{ currentPage = 1; renderJobs(); });
locEl.addEventListener('change', ()=>{ currentPage = 1; renderJobs(); });

// Pagination events
if(prevPageBtn) prevPageBtn.addEventListener('click', ()=>{ if(currentPage>1){ currentPage--; renderJobs(); } });
if(nextPageBtn) nextPageBtn.addEventListener('click', ()=>{ currentPage++; renderJobs(); });
if(pageNumbersEl) pageNumbersEl.addEventListener('click', e=>{
  const btn = e.target.closest('button'); if(!btn) return;
  const p = Number(btn.dataset.page); if(!p) return; currentPage = p; renderJobs();
});

// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.querySelector('.main-nav');
const siteHeader = document.querySelector('.site-header');
if(menuToggle){
  menuToggle.addEventListener('click', ()=>{
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    if(siteHeader) siteHeader.classList.toggle('open', !expanded);
  });
}
if(mainNav){
  mainNav.addEventListener('click', e=>{
    if(e.target && e.target.tagName === 'A'){
      if(siteHeader) siteHeader.classList.remove('open');
      if(menuToggle) menuToggle.setAttribute('aria-expanded','false');
    }
  });
}

// Image slider behavior
(function(){
  const slider = document.querySelector('.slider');
  if(!slider) return;
  const slidesWrap = slider.querySelector('.slides');
  const slides = Array.from(slidesWrap.querySelectorAll('.slide'));
  const prevBtn = slider.querySelector('.slider-btn.prev');
  const nextBtn = slider.querySelector('.slider-btn.next');
  const dotsWrap = slider.querySelector('.slider-dots');
  let index = 0; let autoplayInterval = null; const AUTOPLAY_MS = 4500;

  function buildDots(){
    slides.forEach((s,i)=>{
      const b = document.createElement('button');
      b.setAttribute('aria-label', `Go to slide ${i+1}`);
      b.dataset.index = i;
      if(i===0) b.classList.add('active');
      b.addEventListener('click', ()=>goTo(+b.dataset.index));
      dotsWrap.appendChild(b);
    });
  }

  function update(){
    slidesWrap.style.transform = `translateX(-${index * 100}%)`;
    const dotButtons = dotsWrap.querySelectorAll('button');
    dotButtons.forEach((d,i)=> d.classList.toggle('active', i===index));
  }

  function prev(){ index = (index-1+slides.length)%slides.length; update(); }
  function next(){ index = (index+1)%slides.length; update(); }
  function goTo(i){ index = (i+slides.length)%slides.length; update(); }

  prevBtn.addEventListener('click', ()=>{ prev(); resetAutoplay(); });
  nextBtn.addEventListener('click', ()=>{ next(); resetAutoplay(); });

  // keyboard
  slider.addEventListener('keydown', e=>{
    if(e.key === 'ArrowLeft') prev();
    if(e.key === 'ArrowRight') next();
  });
  slider.tabIndex = 0;

  function startAutoplay(){ stopAutoplay(); autoplayInterval = setInterval(()=>{ next(); }, AUTOPLAY_MS); }
  function stopAutoplay(){ if(autoplayInterval) { clearInterval(autoplayInterval); autoplayInterval = null; } }
  function resetAutoplay(){ stopAutoplay(); startAutoplay(); }

  // pause on hover/focus
  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);
  slider.addEventListener('focusin', stopAutoplay);
  slider.addEventListener('focusout', startAutoplay);

  buildDots(); update(); startAutoplay();
})();

// set footer year
(function(){
  try{
    const el = document.getElementById('current-year');
    if(el) el.textContent = new Date().getFullYear();
  }catch(e){/* silent */}
})();
