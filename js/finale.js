const FinaleController = {
  slider: null,
  fill: null,
  pct: null,
  reaction: null,
  submitBtn: null,
  
  reactionsEN: [
    {max: 10, text: "Hmm..."},
    {max: 25, text: "Try harder 💪"},
    {max: 50, text: "Getting warm 🌡️"},
    {max: 75, text: "Almost there 🔥"},
    {max: 99, text: "So close! 💖"},
    {max: 100, text: "Perfect ❤️"}
  ],
  reactionsFIL: [
    {max: 10, text: "Hmm..."},
    {max: 25, text: "Magsikap pa 💪"},
    {max: 50, text: "Mainit na 🌡️"},
    {max: 75, text: "Malapit na 🔥"},
    {max: 99, text: "Sobrang lapit na! 💖"},
    {max: 100, text: "Perpekto ❤️"}
  ],
  
  toastsEN: [
    "Ziad is crying 😭",
    "Moon is disappointed 🌙",
    "Roses are sad 🌹",
    "The stars refuse this 💫",
    "Try again with full love! ❤️"
  ],
  toastsFIL: [
    "Umiiyak si Ziad 😭",
    "Malungkot ang buwan 🌙",
    "Malungkot ang mga rosas 🌹",
    "Ayaw ng mga bituin 💫",
    "Subukan mo ulit ng buong puso! ❤️"
  ],

  init() {
    this.slider = document.getElementById('love-slider');
    this.fill = document.getElementById('love-fill');
    this.pct = document.getElementById('love-percentage');
    this.reaction = document.getElementById('love-reaction');
    this.submitBtn = document.getElementById('love-submit');
    this.toast = document.getElementById('finale-toast');
    
    if(!this.slider) return;

    this.slider.addEventListener('input', () => this.onInput());
    this.submitBtn.addEventListener('click', (e) => this.onSubmit(e));
  },

  onInput() {
    const val = parseInt(this.slider.value);
    this.fill.style.width = `${val}%`;
    this.pct.textContent = `${val}%`;
    
    const isFil = window.MoonGarden.lang === 'fil';
    const rxList = isFil ? this.reactionsFIL : this.reactionsEN;
    
    let rxText = "";
    for(let i=0; i<rxList.length; i++){
      if(val <= rxList[i].max) {
        rxText = rxList[i].text;
        break;
      }
    }
    this.reaction.textContent = rxText;
    
    // adjust particles if needed
  },

  onSubmit(e) {
    e.preventDefault();
    const val = parseInt(this.slider.value);
    
    if (val < 100) {
      this.evade();
    } else {
      this.success();
    }
  },

  evade() {
    this.submitBtn.classList.add('evading');
    this.submitBtn.style.position = 'absolute';
    
    const padding = 20;
    const btnWidth = this.submitBtn.offsetWidth;
    const btnHeight = this.submitBtn.offsetHeight;
    
    const container = document.querySelector('.finale-container');
    const bounds = container.getBoundingClientRect();
    
    const newX = (Math.random() - 0.5) * 200;
    const newY = (Math.random() - 0.5) * 200;
    
    this.submitBtn.style.transform = `translate(${newX}px, ${newY}px)`;
    
    this.showToast();
    
    setTimeout(() => {
       this.submitBtn.style.transform = `translate(0px, 0px)`;
    }, 2000);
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

  success() {
    window.AudioManager.playVictory();
    if(window.MoonGarden.particles) {
      window.MoonGarden.particles.confetti();
      window.MoonGarden.particles.startHeartRain();
      window.MoonGarden.particles.petalStorm();
      
      for(let i=0; i<5; i++) {
        setTimeout(() => {
          const x = Math.random() * window.innerWidth;
          const y = Math.random() * (window.innerHeight/2);
          window.MoonGarden.particles.firework(x, y);
        }, i * 500);
      }
    }
    
    this.submitBtn.style.display = 'none';
    
    setTimeout(() => {
      window.MoonGarden.showScreen('screen-success');
      this.animateSuccess();
    }, 3000);
  },

  animateSuccess() {
    const moon = document.querySelector('.success-moon');
    const t1 = document.querySelector('.success-title');
    const q1 = document.querySelector('.success-quote-1');
    const q2 = document.querySelector('.success-quote-2');
    
    if(moon) {
      moon.style.transform = 'scale(0)';
      setTimeout(()=> moon.style.transform = 'scale(1)', 100);
      moon.style.transition = 'transform 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    }
    
    // Fireworks loop
    setInterval(() => {
      if(window.MoonGarden.particles) {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * (window.innerHeight/2);
        window.MoonGarden.particles.firework(x, y);
      }
    }, 2000);
  }
};

window.FinaleController = FinaleController;
