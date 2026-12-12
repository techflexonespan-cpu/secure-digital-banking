/**
 * FinSec India — Interactive UI & Readiness Assessment
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile navigation toggle
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Interactive Banking Security Readiness Widget
  const checkboxes = document.querySelectorAll('.readiness-check');
  const scoreValue = document.getElementById('readiness-score');
  const scoreBar = document.getElementById('readiness-bar');
  const scoreRec = document.getElementById('readiness-rec');

  if (checkboxes.length > 0 && scoreValue && scoreBar && scoreRec) {
    const updateScore = () => {
      let total = 0;
      let max = 0;
      checkboxes.forEach((cb) => {
        const weight = Number(cb.dataset.weight || 20);
        max += weight;
        if (cb.checked) total += weight;
      });
      const pct = max > 0 ? Math.round((total / max) * 100) : 0;
      scoreValue.textContent = `${pct}%`;
      scoreBar.style.width = `${pct}%`;

      if (pct >= 80) {
        scoreBar.style.background = 'linear-gradient(90deg, #10b981, #14b8a6)';
        scoreRec.innerHTML =
          'Strong posture. Review <a href="https://secure-digitalbanking.com/resources/fido2-for-banks" target="_blank" rel="noopener">FIDO2 hardware & passkey benchmarks</a> for continuous assurance.';
      } else if (pct >= 50) {
        scoreBar.style.background = 'linear-gradient(90deg, #0ea5e9, #14b8a6)';
        scoreRec.innerHTML =
          'Moderate posture. Consider replacing legacy SMS OTP with <a href="https://secure-digitalbanking.com/authentication" target="_blank" rel="noopener">phishing-resistant MFA & transaction signing</a>.';
      } else {
        scoreBar.style.background = 'linear-gradient(90deg, #f59e0b, #f43f5e)';
        scoreRec.innerHTML =
          'High exposure to SIM-swap and overlay attacks. Explore <a href="https://secure-digitalbanking.com/mobile-security" target="_blank" rel="noopener">mobile app shielding & RASP</a> and <a href="https://secure-digitalbanking.com/resources/rbi-mfa-guidelines" target="_blank" rel="noopener">RBI MFA compliance</a>.';
      }
    };

    checkboxes.forEach((cb) => cb.addEventListener('change', updateScore));
    updateScore();
  }

  // 3. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (btn) {
      btn.addEventListener('click', () => {
        const isOpen = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
        const icon = btn.querySelector('.faq-icon');
        if (icon) icon.textContent = isOpen ? '−' : '+';
      });
    }
  });
});
