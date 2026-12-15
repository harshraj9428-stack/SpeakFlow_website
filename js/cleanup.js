/**
 * Interactive Cleanup Comparison Tabs
 * Displays raw dictated speech alongside post-processed text inserted at cursor.
 */
(function (global) {
  'use strict';

  const CLEANUP_EXAMPLES = {
    fillers: {
      rawHtml: '<span class="filler-strike">um</span> i built speakflow using <span class="filler-strike">uh</span> groq <span class="filler-strike">hmm</span> and it works really fast <span class="filler-strike">period</span>',
      cleanText: 'I built SpeakFlow using Groq, and it works really fast.',
      note: 'Offline Rule-Based TextCleaner · 0ms network latency',
      tags: ['Filler Removal', 'Personal Dictionary', 'Pronoun Casing', 'Punctuation']
    },
    hinglish: {
      rawHtml: 'haan bhai <span class="filler-strike">matlab</span> kal subah 10 baje <span class="filler-strike">um</span> speakflow ka release push kar denge',
      cleanText: 'Haan bhai, kal subah 10 baje SpeakFlow ka release push kar denge.',
      note: 'Groq Whisper (whisper-large-v3-turbo) · Auto code-switching',
      tags: ['Hinglish Auto', 'Filler Removal', 'Personal Dictionary', 'Sentence Casing']
    },
    formatting: {
      rawHtml: '<span class="filler-strike">uh</span> action items <span class="filler-strike">new line</span> verify kubernetes pods <span class="filler-strike">comma</span> update readme <span class="filler-strike">new paragraph</span> thanks team',
      cleanText: 'Action items\nVerify Kubernetes pods, update README\n\nThanks team.',
      note: 'Spoken formatting commands + Cursor context matching',
      tags: ['Spoken Commands', 'New Line / Paragraph', 'Personal Dictionary', 'Cursor Casing']
    }
  };

  function initCleanup() {
    const rawEl = document.getElementById('cleanupRawText');
    const cleanEl = document.getElementById('cleanupCleanText');
    const noteEl = document.getElementById('cleanupSourceNote');
    const tagsEl = document.getElementById('cleanupTags');

    if (!rawEl || !cleanEl || !noteEl || !tagsEl) {
      return;
    }

    function renderCleanupTab(key) {
      const example = CLEANUP_EXAMPLES[key];
      if (!example) return;

      rawEl.innerHTML = example.rawHtml;
      cleanEl.textContent = example.cleanText;
      noteEl.textContent = example.note;
      tagsEl.innerHTML = example.tags
        .map(tag => `<span class="pipeline-tag mono">${tag}</span>`)
        .join('');
    }

    document.querySelectorAll('.cleanup-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.cleanup-tab-btn').forEach(other => {
          other.classList.toggle('active', other === btn);
        });
        renderCleanupTab(btn.dataset.cleanupTab);
      });
    });

    renderCleanupTab('fillers');
  }

  global.SpeakFlow = global.SpeakFlow || {};
  global.SpeakFlow.initCleanup = initCleanup;
})(window);
