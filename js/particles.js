class ParticleSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.activeEffects = {
      stars: true,
      petals: true,
      hearts: false,
      confetti: false,
      petalStorm: false,
      fireworks: []
    };
    
    this.isMobile = navigator.maxTouchPoints > 0 || window.innerWidth < 768;
    this.resize();
    window.addEventListener('resize', () => this.resize());
    
    this.initStars();
    this.initPetals();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.scale(dpr, dpr);
  }

  initStars() {
    this.stars = [];
    const count = this.isMobile ? 50 : 100;
    for (let i = 0; i < count; i++) {
      this.stars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        size: Math.random() * 2 + 0.5,
        baseAlpha: Math.random() * 0.5 + 0.1,
        speed: Math.random() * 0.02 + 0.005,
        angle: Math.random() * Math.PI * 2
      });
    }
  }

  initPetals() {
    this.petals = [];
    const count = this.isMobile ? 8 : 15;
    for (let i = 0; i < count; i++) {
      this.petals.push(this.createPetal());
    }
  }

  createPetal() {
    return {
      x: Math.random() * this.width,
      y: Math.random() * this.height - this.height,
      size: Math.random() * 5 + 5,
      speedX: Math.random() * 1 - 0.5,
      speedY: Math.random() * 1 + 0.5,
      angle: Math.random() * Math.PI * 2,
      spin: Math.random() * 0.05 - 0.025,
      opacity: Math.random() * 0.5 + 0.3
    };
  }

  firework(x, y, color) {
    const particles = [];
    for (let i = 0; i < 30; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 3 + 1;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: color || `hsl(${Math.random() * 360}, 100%, 70%)`
      });
    }
    this.activeEffects.fireworks.push(particles);
  }

  startHeartRain() {
    this.activeEffects.hearts = true;
    this.hearts = [];
    const count = this.isMobile ? 20 : 40;
    for (let i = 0; i < count; i++) {
      this.hearts.push({
        x: Math.random() * this.width,
        y: Math.random() * -this.height,
        size: Math.random() * 10 + 5,
        speedY: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.5
      });
    }
  }

  stopHeartRain() {
    this.activeEffects.hearts = false;
  }

  confetti() {
    this.activeEffects.confetti = true;
    this.confettiParticles = [];
    for (let i = 0; i < 100; i++) {
      this.confettiParticles.push({
        x: this.width / 2,
        y: this.height / 2,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10 - 2,
        size: Math.random() * 8 + 4,
        color: `hsl(${Math.random() * 360}, 80%, 60%)`,
        angle: Math.random() * Math.PI * 2,
        spin: Math.random() * 0.2 - 0.1
      });
    }
  }

  petalStorm() {
    this.activeEffects.petalStorm = true;
    this.stormPetals = [];
    const count = this.isMobile ? 25 : 50;
    for (let i = 0; i < count; i++) {
      this.stormPetals.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        size: Math.random() * 8 + 6,
        speedX: Math.random() * 4 + 2,
        speedY: Math.random() * 2 + 1,
        angle: Math.random() * Math.PI * 2,
        spin: Math.random() * 0.1,
        opacity: Math.random() * 0.5 + 0.5
      });
    }
  }

  stopPetalStorm() {
    this.activeEffects.petalStorm = false;
  }

  start() {
    const animate = () => {
      this.ctx.clearRect(0, 0, this.width, this.height);
      
      if (this.activeEffects.stars) this.drawStars();
      if (this.activeEffects.petals) this.drawPetals(this.petals, false);
      if (this.activeEffects.petalStorm) this.drawPetals(this.stormPetals, true);
      if (this.activeEffects.hearts) this.drawHearts();
      if (this.activeEffects.confetti) this.drawConfetti();
      this.drawFireworks();

      requestAnimationFrame(animate);
    };
    animate();
  }

  drawStars() {
    this.ctx.fillStyle = '#fff';
    this.stars.forEach(star => {
      star.angle += star.speed;
      const alpha = star.baseAlpha + Math.sin(star.angle) * 0.2;
      this.ctx.globalAlpha = Math.max(0, alpha);
      this.ctx.beginPath();
      this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      this.ctx.fill();
    });
    this.ctx.globalAlpha = 1;
  }

  drawPetals(petalsArray, isStorm) {
    petalsArray.forEach(petal => {
      petal.x -= petal.speedX;
      petal.y += petal.speedY;
      petal.angle += petal.spin;

      if (petal.y > this.height || petal.x < 0) {
        petal.y = isStorm ? Math.random() * this.height : -20;
        petal.x = isStorm ? this.width + 20 : Math.random() * this.width;
      }

      this.ctx.save();
      this.ctx.translate(petal.x, petal.y);
      this.ctx.rotate(petal.angle);
      this.ctx.globalAlpha = petal.opacity;
      this.ctx.fillStyle = '#ff4d88';
      this.ctx.beginPath();
      this.ctx.ellipse(0, 0, petal.size, petal.size / 2, 0, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
    });
  }

  drawHearts() {
    this.ctx.fillStyle = '#ff4d88';
    this.hearts.forEach(heart => {
      heart.y += heart.speedY;
      if (heart.y > this.height) heart.y = -20;

      this.ctx.save();
      this.ctx.translate(heart.x, heart.y);
      this.ctx.globalAlpha = heart.opacity;
      
      const s = heart.size / 10;
      this.ctx.beginPath();
      this.ctx.moveTo(0, 3*s);
      this.ctx.bezierCurveTo(0,0, -5*s,0, -5*s,3*s);
      this.ctx.bezierCurveTo(-5*s,5.5*s, 0,7.5*s, 0,10*s);
      this.ctx.bezierCurveTo(0,7.5*s, 5*s,5.5*s, 5*s,3*s);
      this.ctx.bezierCurveTo(5*s,0, 0,0, 0,3*s);
      this.ctx.fill();
      this.ctx.restore();
    });
  }

  drawConfetti() {
    if (!this.confettiParticles) return;
    this.confettiParticles.forEach((p, index) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.1; // gravity
      p.angle += p.spin;

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate(p.angle);
      this.ctx.fillStyle = p.color;
      this.ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
      this.ctx.restore();

      if (p.y > this.height) {
        this.confettiParticles.splice(index, 1);
      }
    });
    if (this.confettiParticles.length === 0) this.activeEffects.confetti = false;
  }

  drawFireworks() {
    this.activeEffects.fireworks.forEach((fw, index) => {
      let isAlive = false;
      fw.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05; // gravity
        p.alpha -= 0.015;
        if (p.alpha > 0) {
          isAlive = true;
          this.ctx.save();
          this.ctx.globalAlpha = p.alpha;
          this.ctx.fillStyle = p.color;
          this.ctx.beginPath();
          this.ctx.arc(p.x, p.y, 2, 0, Math.PI*2);
          this.ctx.fill();
          this.ctx.restore();
        }
      });
      if (!isAlive) this.activeEffects.fireworks.splice(index, 1);
    });
  }
}
window.ParticleSystem = ParticleSystem;
