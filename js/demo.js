/**
 * Interactive Hero Android Phone & Floating Capsule Demo
 * Simulates right-docked capsule states: idle -> recording -> processing -> success.
 */
(function (global) {
  'use strict';

  const HERO_SCENARIOS = {
    english: {
      appTitle: 'WhatsApp · Product Team',
      engine: 'whisper-large-v3-turbo',
      raw: "um hey team let's ship the speakflow update tomorrow morning period",
      clean: "Hey team, let's ship the SpeakFlow update tomorrow morning."
    },
    hinglish: {
      appTitle: 'WhatsApp · Dev Group',
      engine: 'whisper-large-v3-turbo · hinglish',
      raw: 'haan bhai matlab kal morning mein speakflow ka build push kar denge',
      clean: 'Haan bhai, kal morning mein SpeakFlow ka build push kar denge.'
    },
    formatting: {
      appTitle: 'Notes · Release Checklist',
      engine: 'android-stt · dictionary',
      raw: 'uh test kubernetes deployment comma new line verify groq whisper latency period',
      clean: 'Test Kubernetes deployment,\nVerify Groq Whisper latency.'
    }
  };

  function initDemo() {
    const heroCapsulePill = document.getElementById('heroCapsulePill');
    const heroPreviewChip = document.getElementById('heroPreviewChip');
    const mockInputBox = document.getElementById('mockInputBox');
    const mockAppTitle = document.getElementById('mockAppTitle');
    const heroEngineLabel = document.getElementById('heroEngineLabel');
    const tryDemoBtn = document.getElementById('tryDemoBtn');
    const demoSection = document.getElementById('demo');

    if (!heroCapsulePill || !heroPreviewChip || !mockInputBox || !mockAppTitle || !heroEngineLabel) {
      return;
    }

    let currentScenarioKey = 'english';
    let demoTimers = [];
    let waveTimer = null;
    let clockTimer = null;

    function clearDemoTimers() {
      demoTimers.forEach(id => clearTimeout(id));
      demoTimers = [];
      clearInterval(waveTimer);
      clearInterval(clockTimer);
    }

    function renderCapsule(phase) {
      heroCapsulePill.className = `hero-capsule-pill state-${phase}`;

      if (phase === 'idle') {
        heroPreviewChip.classList.remove('visible');
        heroCapsulePill.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F2F2EE" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0" />
            <line x1="12" y1="18" x2="12" y2="21" />
          </svg>
        `;
      } else if (phase === 'recording') {
        heroCapsulePill.innerHTML = `
          <div class="cap-rec-left">
            <span class="cap-pulse-dot"></span>
            <div class="cap-waveform">
              <span class="cap-bar"></span>
              <span class="cap-bar"></span>
              <span class="cap-bar"></span>
              <span class="cap-bar"></span>
              <span class="cap-bar"></span>
              <span class="cap-bar"></span>
              <span class="cap-bar"></span>
            </div>
          </div>
          <div class="cap-rec-right">
            <span class="cap-timer mono tnum" id="heroCapTimer">0:00</span>
            <button class="cap-cancel-btn" id="heroCancelBtn" type="button" aria-label="Cancel demo recording">
              <svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke="#F2F2EE" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
                <line x1="3" y1="3" x2="11" y2="11" />
                <line x1="11" y1="3" x2="3" y2="11" />
              </svg>
            </button>
          </div>
        `;

        const cancelBtn = document.getElementById('heroCancelBtn');
        if (cancelBtn) {
          cancelBtn.addEventListener('click', e => {
            e.stopPropagation();
            clearDemoTimers();
            renderCapsule('idle');
            mockInputBox.innerHTML = '<span class="mock-placeholder">Message...</span><span class="mock-cursor"></span>';
            demoTimers.push(setTimeout(() => runDemoSequence(currentScenarioKey), 2800));
          });
        }

        let sec = 0;
        clockTimer = setInterval(() => {
          sec += 1;
          const timerEl = document.getElementById('heroCapTimer');
          if (timerEl) {
            timerEl.textContent = `0:${sec < 10 ? '0' : ''}${sec}`;
          }
        }, 1000);

        const bars = heroCapsulePill.querySelectorAll('.cap-bar');
        waveTimer = setInterval(() => {
          bars.forEach((bar, index) => {
            const bias = 1 - Math.abs(index - 3) * 0.16;
            const height = Math.max(4, Math.round((4 + Math.random() * 13) * bias));
            bar.style.height = `${height}px`;
          });
        }, 95);
      } else if (phase === 'processing') {
        clearInterval(waveTimer);
        clearInterval(clockTimer);
        heroPreviewChip.classList.remove('visible');
        heroCapsulePill.innerHTML = `
          <div class="cap-proc-dots"><span></span><span></span><span></span></div>
          <span class="cap-text">Cleaning...</span>
        `;
      } else if (phase === 'success') {
        heroCapsulePill.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F2F2EE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        `;
      }
    }

    function runDemoSequence(key) {
      const scenario = HERO_SCENARIOS[key];
      if (!scenario) return;

      clearDemoTimers();
      currentScenarioKey = key;

      mockAppTitle.textContent = scenario.appTitle;
      heroEngineLabel.textContent = scenario.engine;
      document.querySelectorAll('.scenario-pill').forEach(pill => {
        pill.classList.toggle('active', pill.dataset.scenario === key);
      });

      mockInputBox.innerHTML = '<span class="mock-placeholder">Message...</span><span class="mock-cursor"></span>';
      renderCapsule('idle');

      // 1. Expand capsule to recording state
      demoTimers.push(setTimeout(() => {
        renderCapsule('recording');
        const words = scenario.raw.split(' ');
        heroPreviewChip.textContent = words[0];
        heroPreviewChip.classList.add('visible');

        words.forEach((_, idx) => {
          if (idx === 0) return;
          demoTimers.push(setTimeout(() => {
            heroPreviewChip.textContent = words.slice(0, idx + 1).join(' ');
          }, idx * 210));
        });

        const recordDuration = words.length * 210 + 450;

        // 2. Transition to processing state
        demoTimers.push(setTimeout(() => {
          renderCapsule('processing');
        }, recordDuration));

        // 3. Insert cleaned text and show success checkmark
        demoTimers.push(setTimeout(() => {
          const formattedHtml = scenario.clean.replace(/\n/g, '<br />');
          mockInputBox.innerHTML = `${formattedHtml}<span class="mock-cursor"></span>`;
          renderCapsule('success');
        }, recordDuration + 850));

        // 4. Return to idle state
        demoTimers.push(setTimeout(() => {
          renderCapsule('idle');
        }, recordDuration + 1850));

        // 5. Loop smoothly to the next scenario preset
        demoTimers.push(setTimeout(() => {
          const keys = Object.keys(HERO_SCENARIOS);
          const nextKey = keys[(keys.indexOf(currentScenarioKey) + 1) % keys.length];
          runDemoSequence(nextKey);
        }, recordDuration + 4600));
      }, 650));
    }

    heroCapsulePill.addEventListener('click', () => {
      runDemoSequence(currentScenarioKey);
    });

    heroCapsulePill.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        runDemoSequence(currentScenarioKey);
      }
    });

    document.querySelectorAll('.scenario-pill').forEach(btn => {
      btn.addEventListener('click', () => runDemoSequence(btn.dataset.scenario));
    });

    if (tryDemoBtn && demoSection) {
      tryDemoBtn.addEventListener('click', () => {
        demoSection.scrollIntoView({ behavior: 'smooth' });
        runDemoSequence(currentScenarioKey);
      });
    }

    runDemoSequence('english');
  }

  global.SpeakFlow = global.SpeakFlow || {};
  global.SpeakFlow.initDemo = initDemo;
})(window);
