const GardenController = {
  timerInterval: null,
  startDate: new Date('2026-06-10T21:33:00').getTime(),
  orbitAngle: 0,
  isDragging: false,
  startX: 0,
  lastX: 0,
  autoSpinSpeed: 0.1,
  
  init() {
    this.startTimer();
    this.initGalaxy();
  },

  startTimer() {
    const elDays = document.getElementById('timer-days');
    const elHours = document.getElementById('timer-hours');
    const elMinutes = document.getElementById('timer-minutes');
    const elSeconds = document.getElementById('timer-seconds');
    
    if (!elDays) return;

    const update = () => {
      const now = new Date().getTime();
      let diff = now - this.startDate;
      if (diff < 0) diff = 0; // fallback if in past
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      elDays.textContent = days;
      elHours.textContent = hours.toString().padStart(2, '0');
      elMinutes.textContent = minutes.toString().padStart(2, '0');
      elSeconds.textContent = seconds.toString().padStart(2, '0');
      
      elSeconds.style.transform = 'scale(1.1)';
      setTimeout(() => elSeconds.style.transform = 'scale(1)', 150);
    };
    
    update();
    this.timerInterval = setInterval(update, 1000);
  },

  initGalaxy() {
    this.orbit = document.getElementById('rose-orbit');
    if (!this.orbit) return;
    
    const galaxy = document.getElementById('rose-galaxy');
    
    galaxy.addEventListener('touchstart', (e) => this.dragStart(e.touches[0].clientX), {passive: true});
    galaxy.addEventListener('touchmove', (e) => this.dragMove(e.touches[0].clientX), {passive: false});
    galaxy.addEventListener('touchend', () => this.dragEnd());
    
    galaxy.addEventListener('mousedown', (e) => this.dragStart(e.clientX));
    window.addEventListener('mousemove', (e) => this.dragMove(e.clientX));
    window.addEventListener('mouseup', () => this.dragEnd());

    const roses = document.querySelectorAll('.rose-item');
    roses.forEach(rose => {
      rose.addEventListener('click', (e) => {
        if (this.isDragging && Math.abs(this.lastX - this.startX) > 5) return; // it was a drag, not a click
        const roseNumber = rose.getAttribute('data-rose');
        this.selectRose(rose, roseNumber);
      });
    });

    this.spinLoop();
  },

  dragStart(x) {
    this.isDragging = true;
    this.startX = x;
    this.lastX = x;
    this.orbit.style.animation = 'none';
  },

  dragMove(x) {
    if (!this.isDragging) return;
    const delta = x - this.lastX;
    this.orbitAngle += delta * 0.5;
    this.orbit.style.transform = `rotateY(${this.orbitAngle}deg)`;
    this.lastX = x;
  },

  dragEnd() {
    this.isDragging = false;
  },

  spinLoop() {
    if (!this.isDragging && this.orbit) {
      this.orbitAngle += this.autoSpinSpeed;
      this.orbit.style.transform = `rotateY(${this.orbitAngle}deg)`;
    }
    requestAnimationFrame(() => this.spinLoop());
  },

  selectRose(roseEl, roseNumber) {
    window.AudioManager.playSparkle();
    roseEl.style.transform = `scale(1.5) ${roseEl.style.transform.split('scale')[0]}`;
    const glow = roseEl.querySelector('.rose-glow');
    if(glow) glow.style.opacity = '1';
    
    setTimeout(() => {
      window.MoonGarden.showMemory(roseNumber);
      roseEl.style.transform = roseEl.style.transform.replace('scale(1.5)', '');
      if(glow) glow.style.opacity = '';
    }, 600);
  },

  returnFromMemory() {
    // Reset state if needed
  }
};

window.GardenController = GardenController;
