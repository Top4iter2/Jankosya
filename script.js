/* ============================================
   1. ПЕЧАТАЮЩИЙСЯ ТЕКСТ (конкретное извинение)
   ============================================ */
const apologyText =
  'Я знаю, что подвёл тебя. Я обещал прогулку, а сам задержался на работе. ' +
  'Ты ждала, а я не пришёл. И нет мне оправдания — работа не важнее тебя. ' +
  'Прости меня, пожалуйста. Я всё исправлю 💔';

const tw = document.getElementById('typewriter');
let charIndex = 0;

function typeWriter() {
  if (charIndex < apologyText.length) {
    tw.textContent += apologyText[charIndex++];
    setTimeout(typeWriter, 40 + Math.random() * 35);
  } else {
    tw.classList.add('done');
  }
}
setTimeout(typeWriter, 900);


/* ============================================
   2. ПАРЯЩИЕ СЕРДЕЧКИ НА ФОНЕ
   ============================================ */
const heartsBg = document.getElementById('hearts-bg');
const symbols = ['💗', '💕', '💖', '❤️', '🌸', '🌷', '💞'];

function spawnBgHeart() {
  const h = document.createElement('div');
  h.className = 'heart-float';
  h.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  h.style.left = Math.random() * 100 + 'vw';
  h.style.fontSize = 14 + Math.random() * 22 + 'px';
  h.style.animationDuration = 8 + Math.random() * 8 + 's';
  h.style.opacity = 0.35 + Math.random() * 0.45;
  heartsBg.appendChild(h);
  setTimeout(() => h.remove(), 17000);
}
setInterval(spawnBgHeart, 750);


/* ============================================
   3. ПОЯВЛЕНИЕ КАРТОЧЕК ПРИ СКРОЛЛЕ
   ============================================ */
const cards = document.querySelectorAll('.card');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

cards.forEach((card, i) => {
  card.style.transitionDelay = (i % 3) * 0.12 + 's';
  observer.observe(card);
});


/* ============================================
   4. КУПОН НА ПРОГУЛКУ
   ============================================ */
const claimBtn = document.getElementById('claimCoupon');

claimBtn.addEventListener('click', () => {
  if (claimBtn.classList.contains('claimed')) return;

  claimBtn.textContent = 'Купон активирован ✓';
  claimBtn.classList.add('claimed');

  burstHearts();

  // плавный скролл к финальному вопросу через 1 секунду
  setTimeout(() => {
    document.querySelector('.forgive').scrollIntoView({ behavior: 'smooth' });
  }, 900);
});


/* ============================================
   5. УБЕГАЮЩАЯ КНОПКА «НЕТ»
   ============================================ */
const noBtn = document.getElementById('noBtn');
const noTexts = [
  'Нет',
  'Точно нет?',
  'Подумай ещё 🥺',
  'Не-е-ет 🙈',
  'Ты уверена?',
  'Ну пожалуйста...',
  'Не уходи 😭',
  'Кнопка сломалась 🙃',
  'Только не это 💔',
  'Ладно, давай мириться 🤍'
];
let noIdx = 0;
let fled = false;

function moveNoBtn() {
  const pad = 20;
  const w = noBtn.offsetWidth;
  const h = noBtn.offsetHeight;
  const maxX = window.innerWidth - w - pad;
  const maxY = window.innerHeight - h - pad;
  noBtn.style.left = pad + Math.random() * (maxX - pad) + 'px';
  noBtn.style.top = pad + Math.random() * (maxY - pad) + 'px';
}

function fleeNoBtn(e) {
  if (e) e.preventDefault();

  if (!fled) {
    const rect = noBtn.getBoundingClientRect();

    const ph = document.createElement('span');
    ph.style.width = rect.width + 'px';
    ph.style.height = rect.height + 'px';
    ph.style.display = 'inline-block';
    ph.style.visibility = 'hidden';
    noBtn.parentNode.insertBefore(ph, noBtn);

    noBtn.classList.add('fled');
    noBtn.style.transition = 'none';
    noBtn.style.left = rect.left + 'px';
    noBtn.style.top = rect.top + 'px';

    fled = true;

    requestAnimationFrame(() => {
      noBtn.style.transition = '';
      requestAnimationFrame(moveNoBtn);
    });
  } else {
    moveNoBtn();
  }

  noIdx = (noIdx + 1) % noTexts.length;
  noBtn.textContent = noTexts[noIdx];
}

noBtn.addEventListener('mouseenter', fleeNoBtn);
noBtn.addEventListener('click', fleeNoBtn);
noBtn.addEventListener('touchstart', fleeNoBtn, { passive: false });


/* ============================================
   6. КНОПКА «ДА» → МОДАЛКА + КОНФЕТТИ
   ============================================ */
const yesBtn = document.getElementById('yesBtn');
const modal = document.getElementById('modal');
const closeModalBtn = document.getElementById('closeModal');
const confettiBox = document.getElementById('confetti');

function openModal() {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  burstHearts();
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

yesBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});


/* ============================================
   7. САЛЮТ ИЗ СЕРДЕЧЕК
   ============================================ */
function burstHearts() {
  const emojis = ['💖', '💗', '💕', '❤️', '💞', '🌹', '🌷', '✨'];
  for (let i = 0; i < 45; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'confetti-heart';
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = Math.random() * 100 + 'vw';
      el.style.fontSize = 20 + Math.random() * 26 + 'px';
      el.style.animationDuration = 2.2 + Math.random() * 2.2 + 's';
      confettiBox.appendChild(el);
      setTimeout(() => el.remove(), 5000);
    }, i * 55);
  }
}
