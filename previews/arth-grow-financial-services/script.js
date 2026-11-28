const yearEl = document.querySelector('#year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const SERVICE_DETAILS = {
  'Financial Advisory': {
    desc: 'Goal-based investment planning, retirement & insurance mapping, and portfolio reviews tailored to your risk profile.',
    points: ['Wealth & MF planning', 'Retirement mapping', 'Risk-adjusted reviews'],
  },
  'Accounting & Bookkeeping': {
    desc: 'Accurate books, MIS reports, and reconciliations so you always know exactly where the business stands.',
    points: ['Tally / Zoho setup', 'Monthly MIS reports', 'Bank & ledger reconciliation'],
  },
  'Income Tax & GST': {
    desc: 'ITR filing, GST registration & returns, TDS compliance, and tax planning — filed accurately and on time.',
    points: ['ITR & TDS filing', 'GST registration & returns', 'Tax planning advisory'],
  },
  'Compliance & ROC': {
    desc: 'Company / LLP incorporation, statutory audits, and annual ROC filings handled end-to-end.',
    points: ['Incorporation', 'ROC annual filings', 'Statutory audit support'],
  },
  'Business Setup': {
    desc: 'From entity selection to registrations (PAN, GST, MSME, Udyam), we get your venture legally ready to operate.',
    points: ['Entity selection', 'MSME / Udyam', 'Licences & registrations'],
  },
  'Advisory for Startups & MSMEs': {
    desc: 'Project finance, working capital advisory, and pitch-ready financials for founders across Chhattisgarh.',
    points: ['Project finance', 'Working capital', 'Investor-ready MIS'],
  },
};

const popup = document.querySelector('#welcome-popup');
const popupClose = document.querySelector('#popup-close');
const tabButtons = document.querySelectorAll('.popup-tab');
const panelCall = document.querySelector('#panel-call');
const panelServices = document.querySelector('#panel-services');
const serviceSelect = document.querySelector('#popup-service-select');
const callInterest = document.querySelector('#popup-call-interest');
const previewTitle = document.querySelector('#preview-service-title');
const previewDesc = document.querySelector('#preview-service-desc');
const previewPoints = document.querySelector('#preview-service-points');
const switchToCallBtn = document.querySelector('#switch-to-call');

let hasInteractedWithPopup = false;
let lastFocusedElement = null;

function setPopupTab(tabName) {
  const isCall = tabName !== 'services';
  tabButtons.forEach((btn) => {
    const active = btn.dataset.tab === (isCall ? 'call' : 'services');
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  if (panelCall) panelCall.hidden = !isCall;
  if (panelServices) panelServices.hidden = isCall;
}

const popupDialog = popup?.querySelector('.popup-dialog');

function openPopup(tabName = 'call', { focusDialog = false } = {}) {
  if (!popup) return;
  hasInteractedWithPopup = true;
  lastFocusedElement = document.activeElement;
  setPopupTab(tabName);
  popup.hidden = false;
  document.body.style.overflow = 'hidden';
  if (focusDialog && popupDialog) {
    popupDialog.focus();
  } else {
    popupClose?.focus();
  }
}

function closePopup() {
  if (!popup || popup.hidden) return;
  popup.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

function renderServicePreview(serviceName) {
  const info = SERVICE_DETAILS[serviceName];
  if (!info || !previewTitle || !previewDesc || !previewPoints) return;
  previewTitle.textContent = serviceName;
  previewDesc.textContent = info.desc;
  previewPoints.innerHTML = info.points.map((pt) => `<li>${pt}</li>`).join('');
}

document.querySelectorAll('[data-open-popup]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    openPopup(trigger.dataset.openPopup || 'call');
  });
});

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    setPopupTab(btn.dataset.tab);
  });
});

serviceSelect?.addEventListener('change', (event) => {
  renderServicePreview(event.target.value);
});

switchToCallBtn?.addEventListener('click', () => {
  if (callInterest && serviceSelect) {
    callInterest.value = serviceSelect.value;
  }
  setPopupTab('call');
});

popupClose?.addEventListener('click', closePopup);

popup?.addEventListener('click', (event) => {
  if (event.target === popup) {
    closePopup();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && popup && !popup.hidden) {
    closePopup();
  }
});

window.setTimeout(() => {
  if (!hasInteractedWithPopup && popup && popup.hidden) {
    openPopup('call', { focusDialog: true });
  }
}, 1500);

const contactSection = document.querySelector('#contact');
const whatsappFloat = document.querySelector('.whatsapp-float');
if (contactSection && whatsappFloat && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.some((entry) => entry.isIntersecting);
      whatsappFloat.classList.toggle('is-hidden', visible);
      whatsappFloat.setAttribute('aria-hidden', String(visible));
    },
    { threshold: 0.15 }
  );
  observer.observe(contactSection);
}

function bindValidatedForm(formSelector, noteSelector, successMessage) {
  const form = document.querySelector(formSelector);
  const note = document.querySelector(noteSelector);
  if (!form || !note) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const textTarget = note.querySelector('span') || note;
    if (!form.checkValidity()) {
      textTarget.textContent = 'Please complete all required fields before submitting.';
      note.classList.remove('success');
      note.classList.add('error');
      const firstInvalid = form.querySelector(':invalid');
      firstInvalid?.focus();
      return;
    }
    textTarget.textContent = successMessage;
    note.classList.remove('error');
    note.classList.add('success');
  });
}

bindValidatedForm(
  '#enquiry-form',
  '#form-note',
  'Thank you. Please contact the Raipur office to confirm your consultation; an online submission service has not yet been configured.'
);

bindValidatedForm(
  '#popup-call-form',
  '#popup-call-note',
  'Call request noted. Please contact our Fafadih, Raipur office to confirm your slot; an online submission service is not yet connected.'
);

bindValidatedForm(
  '#popup-services-form',
  '#popup-services-note',
  'Service enquiry noted. Our Raipur team can share full details when you connect with the office.'
);

const vslPlayBtn = document.querySelector('#vsl-play');
const vslPlaceholder = document.querySelector('#vsl-placeholder');
vslPlayBtn?.addEventListener('click', () => {
  if (!vslPlaceholder) return;
  vslPlaceholder.innerHTML = `
    <span class="vsl-badge">VSL · Video slot ready</span>
    <div class="vsl-caption">
      <strong>Embed your Video Sales Letter here</strong>
      <span>Add your YouTube, Vimeo, or MP4 embed URL inside <code>#vsl-frame</code>.</span>
    </div>
    <div class="vsl-ready-actions">
      <button class="button button-primary" type="button" id="vsl-book-cta">Book Your Call</button>
    </div>
  `;
  document.querySelector('#vsl-book-cta')?.addEventListener('click', () => openPopup('call'));
});
