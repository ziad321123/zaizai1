const MemoryController = {
  _memory8BtnTimer: null,
  
  show(roseNumber) {
    if (this._memory8BtnTimer) {
      clearTimeout(this._memory8BtnTimer);
    }
    
    const screenMemory = document.getElementById('screen-memory');
    const roseNumEl = document.getElementById('memory-rose-number');
    const heroEl = document.getElementById('memory-hero');
    const textEl = document.getElementById('memory-text');
    const titleEl = document.getElementById('memory-title');
    
    // Clear previous
    heroEl.innerHTML = '';
    textEl.innerHTML = '';
    titleEl.innerHTML = '';
    
    // Set basic
    screenMemory.setAttribute('data-theme', roseNumber);
    roseNumEl.textContent = '🌹 ' + this.toRoman(roseNumber);
    
    // Set hero image
    const img = document.createElement('img');
    img.src = `assets/images/memory_${roseNumber}.png`;
    img.onerror = () => {
      // Fallback
      img.style.display = 'none';
      heroEl.style.background = 'linear-gradient(135deg, var(--midnight), var(--rose-pink))';
      heroEl.style.minHeight = '30vh';
      heroEl.innerHTML = '<div style="font-family: var(--font-serif); font-size: 2.5rem; color: var(--golden); text-shadow: 0 0 20px var(--golden-glow); width: 100%; text-align: center; padding: 40px;">zaizai - babe❤😘</div>';
    };
    heroEl.appendChild(img);

    // Audio crossfade
    window.AudioManager.crossfadeTo(`memory${roseNumber}`);
    
    // Render content
    this.renderPage(parseInt(roseNumber), titleEl, textEl);
    
    // Back button setup (Top left to go back to garden)
    const backBtn = document.getElementById('memory-back');
    backBtn.innerHTML = '←';
    backBtn.onclick = () => {
      this.hide();
    };
    
    // Bottom Romantic Button (Next Memory or Final Challenge)
    const footer = document.getElementById('memory-footer');
    footer.innerHTML = ''; // Clear previous
    footer.style.textAlign = 'center';
    footer.style.marginTop = '40px';
    footer.style.paddingBottom = '40px';
    
    const createActionBtn = (btnEN, btnFIL, onClick) => {
      const actionBtn = document.createElement('button');
      actionBtn.className = 'romantic-action-btn';
      actionBtn.innerHTML = `<span class="lang-en">${btnEN}</span><span class="lang-fil">${btnFIL}</span>`;
      
      // Add glowing romantic style
      actionBtn.style.padding = '15px 40px';
      actionBtn.style.fontSize = '1.2rem';
      actionBtn.style.fontFamily = 'var(--font-serif)';
      actionBtn.style.color = '#fff';
      actionBtn.style.background = 'linear-gradient(45deg, var(--rose-pink), #ff758c)';
      actionBtn.style.border = '2px solid rgba(255, 255, 255, 0.4)';
      actionBtn.style.borderRadius = '30px';
      actionBtn.style.cursor = 'pointer';
      actionBtn.style.boxShadow = '0 0 20px var(--rose-glow)';
      actionBtn.style.transition = 'transform 0.3s, box-shadow 0.3s';
      actionBtn.onmouseover = () => actionBtn.style.transform = 'scale(1.05)';
      actionBtn.onmouseout = () => actionBtn.style.transform = 'scale(1)';
      actionBtn.onclick = onClick;
      return actionBtn;
    };
    
    if(roseNumber == 8) {
      // For Memory 8: button appears ONLY after all content has rendered
      // Total content time: 5 parts * 3s stagger + typewriter + I love you fade = ~19s
      this._memory8BtnTimer = setTimeout(() => {
        const btn = createActionBtn('Final Challenge ❤️', 'Panghuling Pagsubok ❤️', () => window.MoonGarden.showScreen('screen-finale'));
        btn.style.opacity = '0';
        btn.style.animation = 'fadeInUp 1.2s ease forwards, heartbeatGlow 2s ease-in-out infinite 1.2s';
        footer.appendChild(btn);
      }, 19000);
    } else {
      const btn = createActionBtn('Next Memory ✨', 'Susunod na Alaala ✨', () => this.show(parseInt(roseNumber) + 1));
      btn.style.opacity = '0';
      btn.style.animation = 'fadeInUp 1s ease forwards';
      btn.style.animationDelay = '6s';
      footer.appendChild(btn);
    }
  },

  hide() {
    if (this._memory8BtnTimer) {
      clearTimeout(this._memory8BtnTimer);
    }
    window.MoonGarden.showScreen('screen-main');
    window.GardenController.returnFromMemory();
    window.AudioManager.playAmbient(); // reset to ambient
  },

  renderPage(n, titleEl, textEl) {
    const isFil = window.MoonGarden.lang === 'fil';
    
    const appendHTML = (html, delay) => {
      const div = document.createElement('div');
      div.innerHTML = html;
      div.style.opacity = '0';
      div.style.animation = 'fadeInUp 0.8s ease forwards';
      div.style.animationDelay = `${delay}s`;
      textEl.appendChild(div);
      return div;
    };

    const typewrite = (textEN, textFIL, delay, className = '') => {
      const container = document.createElement('div');
      container.className = className;
      container.style.marginTop = '20px';
      
      const spanEN = document.createElement('span');
      spanEN.className = 'lang-en';
      
      const spanFIL = document.createElement('span');
      spanFIL.className = 'lang-fil';
      
      container.appendChild(spanEN);
      container.appendChild(spanFIL);
      textEl.appendChild(container);
      
      setTimeout(() => {
        let iEN = 0;
        let iFIL = 0;
        const speed = 50;
        
        const typeEN = setInterval(() => {
          if (iEN < textEN.length) {
            spanEN.innerHTML += textEN.charAt(iEN);
            iEN++;
          } else {
            clearInterval(typeEN);
          }
        }, speed);

        const typeFIL = setInterval(() => {
          if (iFIL < textFIL.length) {
            spanFIL.innerHTML += textFIL.charAt(iFIL);
            iFIL++;
          } else {
            clearInterval(typeFIL);
          }
        }, speed);
        
      }, delay * 1000);
    };

    switch(n) {
      case 1:
        titleEl.innerHTML = `<span class="lang-en">The Moon and the Filipino Girl</span><span class="lang-fil">Ang Buwan at ang Dalagang Pilipina</span>`;
        
        appendHTML(`<div class="dialogue-bubble sent">
          <div class="dialogue-sender">Ziad</div>
          <div class="dialogue-text lang-en">I wanted to talk to a beautiful Filipino girl and the moon brought me to you...</div>
          <div class="dialogue-text lang-fil">Gusto kong makipag-usap sa isang magandang Pilipina at dinala ako ng buwan sa'yo...</div>
        </div>`, 0.5);
        
        appendHTML(`<div class="dialogue-bubble received">
          <div class="dialogue-sender">Zaizai</div>
          <div class="dialogue-text lang-en">yeah sure, it's been my dream to meet people like you</div>
          <div class="dialogue-text lang-fil">sige, pangarap ko ring makilala ang mga taong katulad mo</div>
        </div>`, 2.5);
        
        typewrite(
          "And so the moon smiled, knowing two hearts had found each other.",
          "At ngumiti ang buwan, alam niyang dalawang puso ang nagtagpo.",
          5.0,
          "memory-quote"
        );
        break;

      case 2:
        titleEl.innerHTML = `<span class="lang-en">We Have Common Hobbies</span><span class="lang-fil">Magkapareho Tayo ng Hilig</span>`;
        const hobbies = ['😴', '🍕', '💃', '🎤'];
        let hobbyHtml = '<div style="display:flex; justify-content:center; gap:20px; font-size:3rem; margin:20px 0;">';
        hobbies.forEach((h, i) => {
          hobbyHtml += `<div style="animation:float 3s ease-in-out infinite ${i*0.5}s">${h}</div>`;
        });
        hobbyHtml += '</div>';
        appendHTML(hobbyHtml, 0.5);
        
        typewrite(
          "We have common hobbies 😅 Maybe it was the universe telling us something.",
          "Magkapareho tayo ng hilig 😅 Baka sinasabi ng universe na para sa isa't isa tayo.",
          2.5,
          "memory-quote"
        );
        break;

      case 3:
        titleEl.innerHTML = `<span class="lang-en">Truth or Dare Kingdom</span><span class="lang-fil">Kaharian ng Truth or Dare</span>`;
        appendHTML(`<div style="background:rgba(255,255,255,0.05); padding:20px; border-radius:15px; border-left:4px solid var(--rose-pink); text-align:left; margin-bottom:15px;">
          🧊 <span class="lang-en">Ice challenge... and she actually did it!</span><span class="lang-fil">Ice challenge... at ginawa niya talaga!</span>
        </div>`, 0.5);
        appendHTML(`<div style="background:rgba(255,255,255,0.05); padding:20px; border-radius:15px; border-left:4px solid var(--golden); text-align:left; margin-bottom:15px;">
          🏠 <span class="lang-en">Show me your messy room!</span><span class="lang-fil">Ipakita mo ang messy room mo!</span>
        </div>`, 2.0);
        appendHTML(`<div style="background:rgba(255,255,255,0.05); padding:20px; border-radius:15px; border-left:4px solid var(--rose-pink); text-align:left; margin-bottom:15px;">
          📢 <span class="lang-en">Shout I LOVE ZIAD!</span><span class="lang-fil">Sumigaw ng MAHAL KO SI ZIAD!</span>
        </div>`, 3.5);
        typewrite(
          "In every dare, we discovered a new reason to smile.",
          "Sa bawat dare, natuklasan natin ang bagong dahilan para ngumiti.",
          5.0,
          "memory-quote"
        );
        break;

      case 4:
        titleEl.innerHTML = `<span class="lang-en">The Voice I Fell For</span><span class="lang-fil">Ang Boses na Kinagiliwan Ko</span>`;
        typewrite(
          "Your voice messages became my favorite playlist.",
          "Ang voice messages mo ang naging paborito kong playlist.",
          0.5,
          "memory-text-p"
        );
        typewrite(
          "Every call felt like the world stopped just for us.",
          "Sa bawat tawag, parang huminto ang mundo para sa atin.",
          3.0,
          "memory-text-p"
        );
        typewrite(
          "And when you sang... my heart forgot how to beat normally.",
          "At nang kumanta ka... nakalimutan ng puso ko kung paano pumitik ng normal.",
          6.0,
          "memory-quote"
        );
        break;

      case 5:
        titleEl.innerHTML = `<span class="lang-en">The Girl Who Doesn't Know She's Beautiful</span><span class="lang-fil">Ang Dalagang Hindi Niya Alam na Maganda Siya</span>`;
        let mirrorHtml = `
          <div class="mirror-card-container">
            <div class="mirror-card" id="mcard-1">
              <div class="mirror-face mirror-front">
                <span class="lang-en">I'm not pretty...</span><span class="lang-fil">Hindi ako maganda...</span>
              </div>
              <div class="mirror-face mirror-back">
                <span class="lang-en">You are BEAUTIFUL ✨</span><span class="lang-fil">MAGANDA ka ✨</span>
              </div>
            </div>
            <div class="mirror-card" id="mcard-2">
              <div class="mirror-face mirror-front">
                <span class="lang-en">I'm not confident...</span><span class="lang-fil">Wala akong confidence...</span>
              </div>
              <div class="mirror-face mirror-back">
                <span class="lang-en">You are BRAVE 🦁</span><span class="lang-fil">MATAPANG ka 🦁</span>
              </div>
            </div>
            <div class="mirror-card" id="mcard-3">
              <div class="mirror-face mirror-front">
                <span class="lang-en">I'm not enough...</span><span class="lang-fil">Hindi ako sapat...</span>
              </div>
              <div class="mirror-face mirror-back">
                <span class="lang-en">You are MY EVERYTHING 💖</span><span class="lang-fil">Ikaw ang MUNDO ko 💖</span>
              </div>
            </div>
          </div>
        `;
        appendHTML(mirrorHtml, 0.5);
        
        setTimeout(() => {
          document.getElementById('mcard-1').classList.add('flipped');
        }, 2500);
        setTimeout(() => {
          document.getElementById('mcard-2').classList.add('flipped');
        }, 3500);
        setTimeout(() => {
          document.getElementById('mcard-3').classList.add('flipped');
        }, 4500);
        
        typewrite(
          "You are far more beautiful than you think. The moon chose you for a reason.",
          "Mas maganda ka kaysa sa tingin mo. Pinili ka ng buwan dahil may dahilan.",
          6.0,
          "memory-quote"
        );
        break;


      case 6:
        titleEl.innerHTML = `<span class="lang-en">The Pure Heart</span><span class="lang-fil">Ang Dalisay na Puso</span>`;
        appendHTML(`<div style="font-size:4rem; text-align:center; animation:pulse 2s infinite;" id="angry-emoji">😡</div>`, 0.5);
        appendHTML(`<div class="dialogue-bubble received">
          <div class="dialogue-sender">Zaizai</div>
          <div class="dialogue-text lang-en">I'm kinda scared...</div>
          <div class="dialogue-text lang-fil">Natatakot ako...</div>
        </div>`, 2.5);
        
        setTimeout(() => {
          const emoji = document.getElementById('angry-emoji');
          if(emoji) {
            emoji.innerHTML = '❤️';
            emoji.style.transform = 'scale(1.5)';
            emoji.style.transition = 'all 0.5s';
          }
        }, 4000);
        
        typewrite(
          "A heart so pure that even the smallest things matter. That's what makes you special.",
          "Isang pusong dalisay na kahit maliit na bagay ay importante. Yan ang nagpapapili sa'yo.",
          5.5,
          "memory-quote"
        );
        break;

      case 7:
        titleEl.innerHTML = `<span class="lang-en">The Dance & Birthday</span><span class="lang-fil">Ang Sayaw at Kaarawan</span>`;
        appendHTML(`<div style="font-size:3rem; margin:20px 0;">🎂 May 15 🎈</div>`, 0.5);
        appendHTML(`<p style="font-size:1.3rem; margin:20px 0; color:var(--rose-pink); font-weight:bold;">
          <span class="lang-en">Happy Birthday to the most amazing girl in the universe!</span>
          <span class="lang-fil">Happy Birthday sa pinaka-amazing na babae sa buong universe!</span>
        </p>`, 2.0);
        
        typewrite(
          "Every dance, every laugh, every moment — I treasure them all.",
          "Bawat sayaw, bawat tawa, bawat sandali — tina-treasure ko lahat.",
          4.0,
          "memory-quote"
        );
        // trigger confetti if particle system active
        if(window.MoonGarden.particles) window.MoonGarden.particles.confetti();
        break;

      case 8:
        titleEl.innerHTML = `<span class="lang-en">My Wish</span><span class="lang-fil">Ang Aking Hiling</span>`;
        const partsEN = [
          "My dream was to talk to the moon...",
          "To whisper my feelings into the night sky...",
          "But the moon did something unexpected...",
          "It answered back.",
          "Through you."
        ];
        const partsFIL = [
          "Ang pangarap ko ay makausap ang buwan...",
          "Na ibulong ang aking nararamdaman sa kalangitan...",
          "Pero may ginawa ang buwan na hindi ko inaasahan...",
          "Sumagot ito.",
          "Sa pamamagitan mo."
        ];
        
        let t = 1.0;
        for(let i=0; i<partsEN.length; i++) {
          typewrite(partsEN[i], partsFIL[i], t, "memory-text-p");
          t += 3.0; // Staggered dramatic reading pace
        }
        
        appendHTML(`<div style="font-size:3rem; color:var(--rose-pink); text-shadow:0 0 20px var(--rose-glow); margin-top:40px; font-weight:bold;">
          <span class="lang-en">I love you 💖</span><span class="lang-fil">Mahal kita 💖</span>
        </div>`, t + 1);
        
        if(window.MoonGarden.particles) window.MoonGarden.particles.petalStorm();
        break;
    }
    
    // CSS classes now handle language display correctly.
  },

  toRoman(num) {
    const roman = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
    return roman[num] || num;
  }
};

window.MemoryController = MemoryController;
