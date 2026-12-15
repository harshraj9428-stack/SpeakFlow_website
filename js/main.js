/**
 * Speak Flow Website Main Controller
 * Handles toast notifications, clipboard copy, scroll reveal, mobile navigation,
 * FAQ accordion, and the APK download modal.
 */
(function (global) {
  'use strict';

  const DEFAULT_APK_URL = 'downloads/app-debug.apk';
  const DEFAULT_APK_NAME = 'app-debug.apk';

  function initSite() {
    const siteToast = document.getElementById('siteToast');
    let toastTimer = null;

    function showToast(message) {
      if (!siteToast) return;
      siteToast.textContent = message;
      siteToast.classList.add('visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => siteToast.classList.remove('visible'), 2200);
    }

    function fallbackCopy(text, successMsg) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(successMsg || 'Copied to clipboard');
      } catch (err) {
        showToast('Unable to copy');
      }
      document.body.removeChild(ta);
    }

    function copyToClipboard(text, successMsg) {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text)
          .then(() => showToast(successMsg || 'Copied to clipboard'))
          .catch(() => fallbackCopy(text, successMsg));
        return;
      }
      fallbackCopy(text, successMsg);
    }

    // 1. Scroll Reveal (IntersectionObserver)
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(el => observer.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('is-visible'));
    }

    // 2. Mobile Navigation Drawer
    const siteNav = document.querySelector('.site-nav');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');

    function closeMobileDrawer() {
      if (!mobileDrawer || !hamburgerBtn) return;
      mobileDrawer.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    }

    if (hamburgerBtn && mobileDrawer) {
      hamburgerBtn.addEventListener('click', () => {
        const open = mobileDrawer.classList.toggle('open');
        hamburgerBtn.setAttribute('aria-expanded', String(open));
      });

      mobileDrawer.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('click', closeMobileDrawer);
      });

      document.addEventListener('click', e => {
        if (mobileDrawer.classList.contains('open') && siteNav && !siteNav.contains(e.target)) {
          closeMobileDrawer();
        }
      });
    }

    // 3. ADB Install Command Copy
    const copyAdbBtn = document.getElementById('copyAdbBtn');
    const adbCmd = document.getElementById('adbCmd');
    if (copyAdbBtn && adbCmd) {
      copyAdbBtn.addEventListener('click', () => {
        copyToClipboard(adbCmd.textContent.trim(), 'Copied ADB install command');
      });
    }

    // 4. Minimal Accordion FAQ
    document.querySelectorAll('.faq-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        if (!item) return;
        const willOpen = !item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach(other => {
          other.classList.remove('open');
          const otherTrigger = other.querySelector('.faq-trigger');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          item.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });

    // 5. Monochrome Download Modal & Direct APK Link
    const downloadModal = document.getElementById('downloadModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const directApkLink = document.getElementById('directApkLink');

    function openDownloadModal(apkUrl) {
      if (!downloadModal) return;
      if (directApkLink) {
        const resolvedUrl = apkUrl || DEFAULT_APK_URL;
        const fileName = resolvedUrl.split('/').pop() || DEFAULT_APK_NAME;
        directApkLink.setAttribute('href', resolvedUrl);
        directApkLink.setAttribute('download', fileName);
      }
      downloadModal.classList.add('open');
      downloadModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      if (closeModalBtn) closeModalBtn.focus();
    }

    function closeDownloadModal() {
      if (!downloadModal) return;
      downloadModal.classList.remove('open');
      downloadModal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    }

    document.querySelectorAll('[data-open-download]').forEach(btn => {
      btn.addEventListener('click', () => {
        openDownloadModal(btn.dataset.apkUrl);
      });
    });

    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', closeDownloadModal);
    }

    if (downloadModal) {
      downloadModal.addEventListener('click', e => {
        if (e.target === downloadModal) closeDownloadModal();
      });
    }

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (downloadModal && downloadModal.classList.contains('open')) {
          closeDownloadModal();
        }
        if (mobileDrawer && mobileDrawer.classList.contains('open')) {
          closeMobileDrawer();
        }
      }
    });

    if (directApkLink) {
      directApkLink.addEventListener('click', () => {
        const fileName = directApkLink.getAttribute('download') || DEFAULT_APK_NAME;
        showToast(`Starting ${fileName} download...`);
      });
    }

    // 6. Initialize Interactive Sections
    if (global.SpeakFlow && typeof global.SpeakFlow.initCleanup === 'function') {
      global.SpeakFlow.initCleanup();
    }
    if (global.SpeakFlow && typeof global.SpeakFlow.initDemo === 'function') {
      global.SpeakFlow.initDemo();
    }
  }

  document.addEventListener('DOMContentLoaded', initSite);
})(window);
