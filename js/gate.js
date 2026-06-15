const GateController = {
  attemptCount: 0,
  btnNo: null,
  btnYes: null,
  toast: null,
  toastsEN: [
    "Nice try 😏",
    "Moon Garden refuses this answer 🌙",
    "The moon is watching you 👀",
    "Try again... but correctly this time ✨",
    "Ziad's heart is waiting ❤️",
    "The roses won't bloom with that answer 🌹",
    "Even the stars disagree ⭐"
  ],
  toastsFIL: [
    "Nice try 😏",
    "Ayaw ng Moon Garden sa sagot na yan 🌙",
    "Nakatingin ang buwan sa'yo 👀",
    "Subukan mo ulit... ng tama 😏✨",
    "Naghihintay ang puso ni Ziad ❤️",
    "Hindi mamumulaklak ang rosas sa sagot na yan 🌹",
    "Pati bituin hindi agree ⭐"
  ],

  init() {
    this.btnNo = document.getElementById('btn-no');
    this.btnYes = document.getElementById('btn-yes');
    this.toast = document.getElementById('gate-toast');
    
    if (this.btnNo) {
      this.btnNo.addEventListener('mouseover', (e) => this.handleNo(e));
      this.btnNo.addEventListener('touchstart', (e) => this.handleNo(e), {passive: false});
      this.btnNo.addEventListener('click', (e) => this.handleNo(e));
    }
    
    if (this.btnYes) {
      this.btnYes.addEventListener('click', () => this.handleYes());
    }
  },

  handleNo(e) {
    if (e) e.preventDefault();
    this.attemptCount++;
    
    this.btnNo.classList.add('evading');
    this.btnNo.style.position = 'fixed';
    
    const padding = 20;
    const btnWidth = this.btnNo.offsetWidth;
    const btnHeight = this.btnNo.offsetHeight;
    
    const maxX = window.innerWidth - btnWidth - padding;
    const maxY = window.innerHeight - btnHeight - padding;
    
    const newX = Math.max(padding, Math.random() * maxX);
    const newY = Math.max(padding, Math.random() * maxY);
    
    let scale = 1;
    if (this.attemptCount > 3) scale = Math.max(0.7, 1 - (this.attemptCount * 0.05));
    
    const rotation = (Math.random() - 0.5) * 60;
    
    this.btnNo.style.left = `${newX}px`;
    this.btnNo.style.top = `${newY}px`;
    this.btnNo.style.transform = `scale(${scale}) rotate(${rotation}deg)`;
    
    this.showToast();
  },

  showToast() {
    const isFil = window.MoonGarden.lang === 'fil';
    const messages = isFil ? this.toastsFIL : this.toastsEN;
    const msg = messages[Math.floor(Math.random() * messages.length)];
    
    this.toast.textContent = msg;
    this.toast.classList.add('visible');
    
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toast.classList.remove('visible');
    }, 2000);
  },

  handleYes() {
    window.AudioManager.init();
    window.AudioManager.playIntro();
    window.MoonGarden.showScreen('screen-door');
    setTimeout(() => {
      DoorController.start();
    }, 500);
  }
};

const DoorController = {
  start() {
    const frame = document.getElementById('door-frame');
    const light = document.getElementById('door-light');
    
    setTimeout(() => {
      frame.classList.add('shaking');
      window.AudioManager.playDoorSound();
    }, 1000);
    
    setTimeout(() => {
      frame.classList.remove('shaking');
      frame.classList.add('opening');
      const scene = document.getElementById('door-scene');
      if(scene) scene.classList.add('opening-zoom');
    }, 1500);
    
    setTimeout(() => {
      light.classList.add('active');
    }, 2500);
    
    setTimeout(() => {
      window.MoonGarden.showScreen('screen-main');
      setTimeout(() => light.classList.remove('active'), 1000);
      
      // Start background music (Tibok - Earl Agustin)
      const bgMusic = document.getElementById('bg-music');
      if (bgMusic) {
        bgMusic.volume = 0;
        bgMusic.play().then(() => {
          // Gentle fade-in over 3 seconds
          let vol = 0;
          const fadeIn = setInterval(() => {
            vol += 0.02;
            if (vol >= 0.6) {
              vol = 0.6;
              clearInterval(fadeIn);
            }
            bgMusic.volume = vol;
          }, 60);
        }).catch(e => console.warn('Music autoplay blocked:', e));
      }
    }, 4000);
  }
};

window.GateController = GateController;
window.DoorController = DoorController;
