
const dict = {
  es: {
    about_title: "Sobre mí",
    about_text: "Profesional con experiencia en [tu campo].",
    education_title: "Educación",
    experience_title: "Experiencia",
    skills_title: "Habilidades",
    contact_title: "Contacto",
    form_name: "Nombre",
    form_email: "Email",
    form_message: "Mensaje",
    form_send: "Enviar"
  },
  en: {
    about_title: "About",
    about_text: "Professional with experience in [your field].",
    education_title: "Education",
    experience_title: "Experience",
    skills_title: "Skills",
    contact_title: "Contact",
    form_name: "Name",
    form_email: "Email",
    form_message: "Message",
    form_send: "Send"
  }
};

const yearEl = document.getElementById('year');
yearEl.textContent = new Date().getFullYear();

const btnEs = document.getElementById('btn-es');
const btnEn = document.getElementById('btn-en');

function setLang(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = dict[lang][key] || el.textContent;
  });
  if (lang === 'es') { btnEs.classList.add('active'); btnEn.classList.remove('active'); }
  else { btnEn.classList.add('active'); btnEs.classList.remove('active'); }
  localStorage.setItem('lang', lang);
}

btnEs.addEventListener('click', () => setLang('es'));
btnEn.addEventListener('click', () => setLang('en'));

// Initialize language from storage or browser
const stored = localStorage.getItem('lang');
const browserLang = (navigator.language || 'es').slice(0,2);
setLang(stored || (browserLang === 'en' ? 'en' : 'es'));
