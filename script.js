// ─── CANVAS NETWORK ANIMATION ───
(function(){
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d');

  let W, H, nodes = [], animId;
  const NUM = 60, MAX_DIST = 130;

  function resize(){
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function Node(){
    this.x = Math.random()*W;
    this.y = Math.random()*H;
    this.vx = (Math.random()-0.5)*0.4;
    this.vy = (Math.random()-0.5)*0.4;
    this.r = Math.random()*2+1;
  }

  function init(){
    resize();
    nodes = Array.from({length:NUM}, ()=>new Node());
  }

  function draw(){
    ctx.clearRect(0,0,W,H);

    for(let i=0;i<nodes.length;i++){
      let n=nodes[i];

      n.x+=n.vx;
      n.y+=n.vy;

      if(n.x<0||n.x>W) n.vx*=-1;
      if(n.y<0||n.y>H) n.vy*=-1;

      ctx.beginPath();
      ctx.arc(n.x,n.y,n.r,0,Math.PI*2);
      ctx.fillStyle='rgba(59,130,246,0.5)';
      ctx.fill();

      for(let j=i+1;j<nodes.length;j++){
        let m=nodes[j];
        let dx=n.x-m.x;
        let dy=n.y-m.y;
        let d=Math.sqrt(dx*dx+dy*dy);

        if(d<MAX_DIST){
          ctx.beginPath();
          ctx.moveTo(n.x,n.y);
          ctx.lineTo(m.x,m.y);

          // ✅ FIXED LINE (IMPORTANT)
          ctx.strokeStyle = `rgba(59,130,246,${0.15*(1-d/MAX_DIST)})`;

          ctx.lineWidth=0.8;
          ctx.stroke();
        }
      }
    }

    animId = requestAnimationFrame(draw);
  }

  init();
  draw();

  window.addEventListener('resize', ()=>{
    cancelAnimationFrame(animId);
    init();
    draw();
  });
})();


// ─── NAV SCROLL EFFECT ───
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', ()=>{
  if(window.scrollY > 30){
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


// ─── MOBILE MENU ───
const ham = document.getElementById('hamburger');
const mob = document.getElementById('mobileMenu');

ham.addEventListener('click', ()=>{
  ham.classList.toggle('open');
  mob.classList.toggle('open');
});

mob.querySelectorAll('a').forEach(a=>{
  a.addEventListener('click', ()=>{
    ham.classList.remove('open');
    mob.classList.remove('open');
  });
});


// ─── FADE IN ANIMATION ───
const observer = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, {threshold:0.12});

document.querySelectorAll('.fade-in').forEach(el=>observer.observe(el));


// ─── COUNTER ANIMATION ───
function animateCounters(){
  document.querySelectorAll('[data-target]').forEach(el=>{
    const target = +el.dataset.target;
    let count = 0;
    const increment = target / 100;

    function update(){
      count += increment;

      if(count < target){
        el.textContent = Math.floor(count);
        requestAnimationFrame(update);
      } else {
        el.textContent = target;
      }
    }

    update();
  });
}


// ─── COURSE FILTER ───
document.querySelectorAll('.filter-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    document.querySelectorAll('.course-card').forEach(card=>{
      const show = filter==='all' || card.dataset.level===filter;
      card.style.display = show ? 'block' : 'none';
    });
  });
});

const aboutSection = document.getElementById('about');

const observer2 = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      animateCounters();
      observer2.disconnect();
    }
  });
}, { threshold: 0.3 });

observer2.observe(aboutSection);


// ─── FORM FUNCTIONS ───
function scrollToForm(){
  document.getElementById('admissions').scrollIntoView({behavior:'smooth'});
}

function submitForm() {
  const name = document.getElementById('studentName').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if (!name || !phone) {
    alert("Please fill required fields");
    return;
  }

  const toast = document.getElementById('toast');

  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}