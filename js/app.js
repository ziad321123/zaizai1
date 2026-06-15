window.MoonGarden = {
  currentScreen: 'screen-gate',
  lang: 'en',
  particles: null,
  
  init() {
    // Initialize Particles
    if (window.ParticleSystem) {
      this.particles = new ParticleSystem('particle-canvas');
      this.particles.start();
    }
    
    // Setup Language Toggle
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => this.toggleLang());
    }
    
    // Initialize Gate
    if (window.GateController) {
      window.GateController.init();
    }
    
    // Initialize Finale
    if (window.FinaleController) {
      window.FinaleController.init();
    }
    
    // Show initial screen
    this.showScreen('screen-gate');
  },
  
  showScreen(screenId) {
    // Hide current
    const current = document.getElementById(this.currentScreen);
    if (current) current.classList.remove('active');
    
    // Show new
    const next = document.getElementById(screenId);
    if (next) next.classList.add('active');
    
    this.currentScreen = screenId;
    
    // Global Moon Transition
    const moon = document.getElementById('global-moon');
    if (moon) {
      moon.className = 'global-moon'; // reset
      if (screenId === 'screen-gate') moon.classList.add('moon-hidden');
      if (screenId === 'screen-door') moon.classList.add('moon-door');
      if (screenId === 'screen-main') moon.classList.add('moon-main');
      if (screenId === 'screen-memory') moon.classList.add('moon-memory');
      if (screenId === 'screen-finale') moon.classList.add('moon-finale');
      if (screenId === 'screen-success') moon.classList.add('moon-success');
    }
    
    // specific setups
    if (screenId === 'screen-main') {
      if (!this.mainInitialized) {
        window.GardenController.init();
        this.mainInitialized = true;
      }
    }
  },
  
  showMemory(n) {
    this.showScreen('screen-memory');
    if (window.MemoryController) {
      window.MemoryController.show(n);
    }
  },
  
  setLang(lang) {
    this.lang = lang;
    if (lang === 'fil') {
      document.body.classList.add('fil');
      document.getElementById('lang-toggle').textContent = 'ENG';
    } else {
      document.body.classList.remove('fil');
      document.getElementById('lang-toggle').textContent = 'FIL';
    }
  },
  
  toggleLang() {
    this.setLang(this.lang === 'en' ? 'fil' : 'en');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.MoonGarden.init();
  // Reveal body (anti-FOUC: body starts at opacity:0 in inline style)
  document.body.style.opacity = '1';
});
