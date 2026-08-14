/* Strat’Digital+ — Main JavaScript */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-menu');
  const overlay = document.querySelector('.overlay');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      menu.classList.toggle('open');
      if (overlay) overlay.classList.toggle('show');
      document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
    });
    if (overlay) {
      overlay.addEventListener('click', () => {
        toggle.classList.remove('active');
        menu.classList.remove('open');
        overlay.classList.remove('show');
        document.body.style.overflow = '';
      });
    }
    // Close on link click
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        menu.classList.remove('open');
        if (overlay) overlay.classList.remove('show');
        document.body.style.overflow = '';
      });
    });
  }

  // Header scroll
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // Project filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projects = document.querySelectorAll('.project-card');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        projects.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // Contact form → WhatsApp
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('[name="name"]').value.trim();
      const company = contactForm.querySelector('[name="company"]').value.trim();
      const phone = contactForm.querySelector('[name="phone"]').value.trim();
      const service = contactForm.querySelector('[name="service"]').value;
      const budget = contactForm.querySelector('[name="budget"]').value;
      const message = contactForm.querySelector('[name="message"]').value.trim();
      const preferWA = contactForm.querySelector('[name="prefer_whatsapp"]')?.checked;

      let text = `Bonjour Strat'Digital+,\n\n`;
      text += `Je m'appelle ${name}`;
      if (company) text += ` (${company})`;
      text += `.\n`;
      if (phone) text += `Téléphone : ${phone}\n`;
      if (service) text += `Service recherché : ${service}\n`;
      if (budget) text += `Budget approximatif : ${budget}\n`;
      if (message) text += `\nMessage :\n${message}\n`;
      text += `\nJe souhaite être contacté${preferWA ? ' prioritairement sur WhatsApp' : ''}.`;

      const url = `https://wa.me/237659197650?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
    });
  }

  // Recommendation quiz
  const quiz = document.getElementById('reco-quiz');
  if (quiz) {
    let currentStep = 0;
    const steps = quiz.querySelectorAll('.quiz-step');
    const answers = {};

    function showStep(index) {
      steps.forEach((s, i) => s.classList.toggle('active', i === index));
      currentStep = index;
    }

    quiz.querySelectorAll('.quiz-option').forEach(opt => {
      opt.addEventListener('click', () => {
        const step = opt.closest('.quiz-step');
        step.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        answers[step.dataset.step] = opt.dataset.value;

        setTimeout(() => {
          if (currentStep < steps.length - 2) {
            showStep(currentStep + 1);
          } else {
            // Show result
            showStep(steps.length - 1);
            generateRecommendation(answers);
          }
        }, 300);
      });
    });

    function generateRecommendation(ans) {
      const resultBox = document.getElementById('quiz-result-content');
      let reco = 'Pack Professionnel';
      let desc = 'Une offre complète adaptée à la plupart des entreprises qui veulent structurer leur présence digitale.';
      let link = 'tarifs.html';

      if (ans.objectif === 'branding' || ans.identite === 'non') {
        reco = 'Branding Professionnel';
        desc = 'Parfait pour poser des bases solides d’identité visuelle et de positionnement.';
      } else if (ans.objectif === 'site' || ans.site === 'non') {
        reco = 'Création de site web';
        desc = 'Un site professionnel est le socle de votre crédibilité en ligne.';
      } else if (ans.objectif === 'ads' || ans.budget === 'eleve') {
        reco = 'Pack Premium / Sur-mesure';
        desc = 'Pour une stratégie d’acquisition complète avec publicité et automatisation.';
      } else if (ans.budget === 'faible') {
        reco = 'Pack Essentiel';
        desc = 'Idéal pour démarrer rapidement avec un budget maîtrisé.';
      }

      resultBox.innerHTML = `
        <h3>Notre recommandation : ${reco}</h3>
        <p>${desc}</p>
        <div class="btn-group mt-3" style="justify-content:center">
          <a href="${link}" class="btn btn-primary">Voir les offres</a>
          <a href="https://wa.me/237659197650?text=${encodeURIComponent('Bonjour Strat\'Digital+, le questionnaire m\'a recommandé : ' + reco + '. Je souhaite en savoir plus.')}" class="btn btn-green" target="_blank" rel="noopener">Parler à un conseiller</a>
        </div>
      `;
    }

    // Restart
    const restartBtn = document.getElementById('quiz-restart');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        Object.keys(answers).forEach(k => delete answers[k]);
        quiz.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
        showStep(0);
      });
    }
  }

  // Smooth active nav
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
});

// Helper for WhatsApp links
function waLink(message) {
  return `https://wa.me/237659197650?text=${encodeURIComponent(message)}`;
}
