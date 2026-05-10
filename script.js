// script.js
document.addEventListener('DOMContentLoaded', function () {

  // Loading Screen
  const loading = document.getElementById('loading-screen');
  window.addEventListener('load', () => {
    loading.style.opacity = '0';
    setTimeout(() => loading.style.display = 'none', 500);
  });

  // Guest Name from URL ?to=
  const urlParams = new URLSearchParams(window.location.search);
  const guest = urlParams.get('to') || 'Tamu Undangan';
  document.getElementById('guest-name').textContent = guest;

  // Opening - Buka Undangan
  document.getElementById('open-invitation').addEventListener('click', function () {
    document.getElementById('opening').style.display = 'none';
    // Play musik otomatis
    const audio = document.getElementById('bgm');
    audio.play().catch(() => {});
    // Confetti
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    // Scroll ke hero
    document.getElementById('hero').scrollIntoView({ behavior: 'smooth' });
  });

  // Countdown
  const weddingDate = new Date('2026-05-25T09:00:00+07:00').getTime();
  function updateCountdown() {
    const now = new Date().getTime();
    const diff = weddingDate - now;
    if (diff <= 0) {
      document.querySelectorAll('.countdown-item span').forEach(el => el.textContent = '00');
      return;
    }
    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    const minutes = Math.floor((diff % (1000*60*60)) / (1000*60));
    const seconds = Math.floor((diff % (1000*60)) / 1000);
    document.getElementById('days').textContent = String(days).padStart(2,'0');
    document.getElementById('hours').textContent = String(hours).padStart(2,'0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2,'0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2,'0');
  }
  setInterval(updateCountdown, 1000);
  updateCountdown();

  // Music Toggle
  const audio = document.getElementById('bgm');
  const musicBtn = document.getElementById('music-toggle');
  let isPlaying = false;
  musicBtn.addEventListener('click', () => {
    if (isPlaying) {
      audio.pause();
      musicBtn.textContent = '🎵';
    } else {
      audio.play();
      musicBtn.textContent = '⏸';
    }
    isPlaying = !isPlaying;
  });

  // Timeline Scroll Animation
  const timelineItems = document.querySelectorAll('.timeline-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.3 });
  timelineItems.forEach(item => observer.observe(item));

  // Floating Flowers (Canvas)
  const canvas = document.getElementById('flowerCanvas');
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Flower {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = height + 20;
      this.size = Math.random() * 15 + 8;
      this.speed = Math.random() * 2 + 1;
      this.opacity = Math.random() * 0.5 + 0.3;
      this.rotation = Math.random() * 360;
      this.rotSpeed = Math.random() * 2 - 1;
      this.color = `hsla(${Math.random()*40+20}, 70%, 70%, ${this.opacity})`;
    }
    update() {
      this.y -= this.speed;
      this.rotation += this.rotSpeed;
      if (this.y < -50) this.reset();
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation * Math.PI/180);
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const angle = (i * 72) * Math.PI/180;
        const radius = this.size;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = this.color;
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < 25; i++) {
    const p = new Flower();
    p.y = Math.random() * height;
    particles.push(p);
  }

  function animateFlowers() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateFlowers);
  }
  animateFlowers();

  // RSVP & Wish form (simple demo)
  document.getElementById('rsvp-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Terima kasih! Konfirmasi Anda telah diterima.');
  });

  document.getElementById('wish-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.querySelector('input').value;
    const msg = this.querySelector('textarea').value;
    const list = document.getElementById('wish-list');
    const div = document.createElement('div');
    div.innerHTML = `<strong>${name}</strong><p>${msg}</p>`;
    list.prepend(div);
    this.reset();
  });

  // Share Button
  document.getElementById('share-button').addEventListener('click', function() {
    if (navigator.share) {
      navigator.share({
        title: 'Undangan Pernikahan Rara & Raka',
        text: 'Kami mengundang Anda untuk hadir di hari bahagia kami.',
        url: window.location.href
      });
    } else {
      prompt('Salin tautan undangan:', window.location.href);
    }
  });

});