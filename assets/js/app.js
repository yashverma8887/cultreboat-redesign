/**
 * Cultre Boat Redesign — Interactive UI Controller
 * Modular vanilla JS with zero dependencies for fast load & easy live edits.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initHeroSwitcher();
  initServicePillars();
  initCaseStudies();
  initContactForm();
  initFaqAccordion();
});

/* --------------------------------------------------------------------------
   1. Accessible Mobile Drawer
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    toggle.innerHTML = open
      ? '<span aria-hidden="true" style="font-size:1.35rem;line-height:1;">&times;</span>'
      : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="17" x2="20" y2="17"></line></svg>';
  };

  toggle.addEventListener('click', () => {
    setOpen(!drawer.classList.contains('open'));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      setOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   2. Hero Editorial Quick-Switcher
   -------------------------------------------------------------------------- */
function initHeroSwitcher() {
  const img = document.getElementById('hero-showcase-img');
  const tag = document.getElementById('hero-caption-tag');
  const title = document.getElementById('hero-caption-title');
  const buttons = document.querySelectorAll('[data-hero-key]');
  if (!img || !buttons.length) return;

  const slides = {
    design: {
      src: 'assets/images/hero-editorial.jpg',
      alt: 'Indian luxury couture editorial campaign photographed in warm sandstone courtyard light',
      tag: 'Brand & Editorial Direction',
      title: 'Heritage Couture Campaign · Delhi'
    },
    pr: {
      src: 'assets/images/case-pr.jpg',
      alt: 'Luxury PR moodboard with editorial spreads and tactile fabric swatches',
      tag: 'PR & Celebrity Sourcing',
      title: 'Press, Stylists & Editorial Placements'
    },
    social: {
      src: 'assets/images/case-fashion.jpg',
      alt: 'Indian bridal fashion social campaign framed by crimson velvet curtains',
      tag: 'Social & Digital Creation',
      title: 'High-Impact Reels & Lookbook Stories'
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = slides[btn.dataset.heroKey];
      if (!data) return;
      img.src = data.src;
      img.alt = data.alt;
      tag.textContent = data.tag;
      title.textContent = data.title;
      buttons.forEach((b) => b.classList.toggle('active', b === btn));
    });
  });
}

/* --------------------------------------------------------------------------
   3. Interactive 3-Pillar Service Tabs
   -------------------------------------------------------------------------- */
function initServicePillars() {
  const tabs = document.querySelectorAll('[data-pillar]');
  const eyebrow = document.getElementById('pillar-eyebrow');
  const title = document.getElementById('pillar-title');
  const desc = document.getElementById('pillar-desc');
  const list = document.getElementById('pillar-list');
  const cta = document.getElementById('pillar-cta');
  const img = document.getElementById('pillar-img');
  if (!tabs.length || !eyebrow) return;

  const pillars = {
    design: {
      eyebrow: 'Decoding Branding',
      title: 'Brand Identity, Visual Systems & Tone of Voice',
      desc: 'We craft tactile brand worlds—from typography and packaging to lookbook art direction—so luxury and D2C labels command attention across every touchpoint.',
      items: [
        'Brand Strategy & Positioning',
        'Visual Identity & Typography',
        'Editorial Lookbook Art Direction',
        'Packaging & Print Collateral'
      ],
      ctaText: 'Inquire About Design →',
      ctaHref: 'contact.html?service=Brand+Design',
      imgSrc: 'assets/images/case-pr.jpg',
      imgAlt: 'Editorial brand strategy moodboard with deckled lookbook and fabric swatches'
    },
    pr: {
      eyebrow: 'Decoding Impact',
      title: 'Celebrity Sourcing, Stylist Pulls & Editorial PR',
      desc: 'Strategic media relationships, red-carpet placements, and stylist networks across India that convert seasonal collections into national press moments.',
      items: [
        'Celebrity & Red-Carpet Sourcing',
        'Stylist & Magazine Pulls',
        'National Press & Coverage',
        'Launch Events & Press Previews'
      ],
      ctaText: 'Inquire About PR →',
      ctaHref: 'contact.html?service=PR+%26+Celebrity',
      imgSrc: 'assets/images/case-fashion.jpg',
      imgAlt: 'Luxury couture campaign framed between crimson velvet curtains'
    },
    social: {
      eyebrow: 'Decoding Culture',
      title: 'Social Media Strategy, Reels & Creator Partnerships',
      desc: 'End-to-end content calendars, shoot production, and creator collaborations designed to turn passive scrolling into genuine brand loyalty.',
      items: [
        'Monthly Social Calendars & Grids',
        'Reels & Campaign Production',
        'Influencer & Creator Seeding',
        'Community & Launch Momentum'
      ],
      ctaText: 'Inquire About Social →',
      ctaHref: 'contact.html?service=Social+%26+Digital',
      imgSrc: 'assets/images/case-eyewear.jpg',
      imgAlt: 'Luxury eyewear still life under warm editorial sunlight'
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const data = pillars[tab.dataset.pillar];
      if (!data) return;

      eyebrow.textContent = data.eyebrow;
      title.textContent = data.title;
      desc.textContent = data.desc;
      list.innerHTML = data.items.map((item) => `<li>${item}</li>`).join('');
      cta.textContent = data.ctaText;
      cta.href = data.ctaHref;
      img.src = data.imgSrc;
      img.alt = data.imgAlt;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
    });
  });
}

/* --------------------------------------------------------------------------
   4. Case Study Category Filters + Accessible Lightbox Modal
   -------------------------------------------------------------------------- */
function initCaseStudies() {
  const filterBtns = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('.case-card');
  const modal = document.getElementById('case-modal');
  if (!filterBtns.length && !modal) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  if (!modal) return;

  const caseDetails = [
    {
      id: 'pernia',
      eyebrow: 'Fashion · Social & Digital',
      title: "Pernia's Pop-Up Shop",
      img: 'assets/images/case-fashion.jpg',
      alt: 'Indian bridal couture campaign framed by crimson velvet curtains',
      summary: 'Built high-tempo festive and bridal digital storytelling anchored around designer spotlights, lookbook reels, and cohesive feed curation.',
      scope: 'Campaign Art Direction · Social Media Reels · Designer Spotlight Storytelling',
      serviceParam: 'Social+%26+Digital'
    },
    {
      id: 'gazal',
      eyebrow: 'PR & Celebrity Sourcing',
      title: 'Gazal Gupta Couture',
      img: 'assets/images/case-pr.jpg',
      alt: 'Luxury PR moodboard with editorial spreads and fabric swatches',
      summary: 'Orchestrated celebrity wardrobe placements, stylist relationships, and editorial features across leading luxury fashion media.',
      scope: 'Celebrity Sourcing · Stylist Pull Management · National Editorial Placements',
      serviceParam: 'PR+%26+Celebrity'
    },
    {
      id: 'dayal',
      eyebrow: 'Luxury & Eyewear',
      title: 'Dayal Opticals',
      img: 'assets/images/case-eyewear.jpg',
      alt: 'Luxury eyewear still life on travertine stone',
      summary: 'Refreshed digital brand positioning for a heritage optical house with creator collaborations, seasonal product drops, and editorial visuals.',
      scope: 'Brand Positioning · Creator Collaborations · Visual Grid Direction',
      serviceParam: 'Brand+Design'
    },
    {
      id: 'dmodot',
      eyebrow: 'Lifestyle & D2C',
      title: 'Dmodot',
      img: 'assets/images/case-footwear.jpg',
      alt: 'Handcrafted espresso leather loafers on dark architectural steps',
      summary: 'Translated bespoke Indian shoemaking into sharp, craft-focused social campaigns and product storytelling.',
      scope: 'Social Storytelling · Product Launch Direction · Community Growth',
      serviceParam: 'Full+Studio+Retainer'
    }
  ];

  let currentIdx = 0;
  const modalImg = document.getElementById('modal-img');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalScope = document.getElementById('modal-scope');
  const modalCta = document.getElementById('modal-cta');
  const closeBtn = document.getElementById('modal-close');

  const renderModal = (idx) => {
    currentIdx = (idx + caseDetails.length) % caseDetails.length;
    const c = caseDetails[currentIdx];
    modalImg.src = c.img;
    modalImg.alt = c.alt;
    modalEyebrow.textContent = c.eyebrow;
    modalTitle.textContent = c.title;
    modalSummary.textContent = c.summary;
    modalScope.textContent = c.scope;
    modalCta.href = `contact.html?service=${c.serviceParam}`;
  };

  const openModal = (id) => {
    const idx = caseDetails.findIndex((c) => c.id === id);
    renderModal(idx >= 0 ? idx : 0);
    modal.classList.add('open');
    closeBtn.focus();
  };

  const closeModal = () => modal.classList.remove('open');

  document.querySelectorAll('[data-case-id]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.caseId));
  });

  closeBtn.addEventListener('click', closeModal);
  document.getElementById('modal-prev').addEventListener('click', () => renderModal(currentIdx - 1));
  document.getElementById('modal-next').addEventListener('click', () => renderModal(currentIdx + 1));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') renderModal(currentIdx - 1);
    if (e.key === 'ArrowRight') renderModal(currentIdx + 1);
  });
}

/* --------------------------------------------------------------------------
   5. Smart Contact Form (Query Param Prefill + Client Validation)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const serviceChips = document.querySelectorAll('#service-chips .select-chip');
  const budgetChips = document.querySelectorAll('#budget-chips .select-chip');

  // Pre-select service chip if user clicked from Homepage pillar/case study
  const params = new URLSearchParams(window.location.search);
  const preService = params.get('service');
  if (preService) {
    serviceChips.forEach((chip) => {
      const match = chip.dataset.service.toLowerCase() === preService.toLowerCase();
      chip.classList.toggle('selected', match);
    });
  }

  const syncChipAria = () => {
    serviceChips.forEach((c) => c.setAttribute('aria-pressed', String(c.classList.contains('selected'))));
    budgetChips.forEach((c) => c.setAttribute('aria-pressed', String(c.classList.contains('selected'))));
  };
  syncChipAria();

  serviceChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('selected');
      syncChipAria();
    });
  });

  budgetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      budgetChips.forEach((c) => c.classList.toggle('selected', c === chip));
      syncChipAria();
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('full-name');
    const emailEl = document.getElementById('work-email');
    const briefEl = document.getElementById('project-brief');

    const nameValid = nameEl.value.trim().length > 1;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
    const briefValid = briefEl.value.trim().length > 8;

    document.getElementById('err-name').classList.toggle('visible', !nameValid);
    document.getElementById('err-email').classList.toggle('visible', !emailValid);
    document.getElementById('err-brief').classList.toggle('visible', !briefValid);

    if (!nameValid || !emailValid || !briefValid) return;

    const selectedServices = Array.from(serviceChips)
      .filter((c) => c.classList.contains('selected'))
      .map((c) => c.dataset.service);
    const selectedBudget = Array.from(budgetChips).find((c) => c.classList.contains('selected'))?.dataset.budget || 'Not specified';

    const summaryText = `Thanks, ${nameEl.value.trim()}. We logged your inquiry for ${selectedServices.join(', ') || 'Creative Services'} (${selectedBudget}) and will reply to ${emailEl.value.trim()} within 24 hours.`;
    document.getElementById('form-success-details').textContent = summaryText;
    document.getElementById('form-success').classList.add('visible');
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   6. FAQ Accordion
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const btn = item.querySelector('.faq-trigger');
    const icon = btn?.querySelector('span[aria-hidden="true"]');
    if (!btn) return;
    if (icon) icon.textContent = item.classList.contains('open') ? '−' : '+';
    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');
      item.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
      if (icon) icon.textContent = willOpen ? '−' : '+';
    });
  });
}
