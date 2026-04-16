// import { translations } from '../data/translations';
// import type { Translations } from '../types/translations';

export class I18nService {
  private currentLang: 'fr' | 'en' = 'fr';
  // private translations: Translations;

  constructor() {
    // this.translations = translations;
    this.loadSavedLanguage();
  }

  private loadSavedLanguage() {
    const savedLang = localStorage.getItem('f2itech-lang');
    if (savedLang && ['fr', 'en'].includes(savedLang)) {
      this.currentLang = savedLang as 'fr' | 'en';
    }
  }

  setLanguage(lang: 'fr' | 'en') {
    this.currentLang = lang;
    localStorage.setItem('f2itech-lang', lang);
    this.applyTranslations();
  }

  getCurrentLanguage(): 'fr' | 'en' {
    return this.currentLang;
  }

  getTranslation(_key: string): string | null {
    // const keys = key.split('.');
    // let value: any = this.translations[this.currentLang];
    
    // for (const k of keys) {
    //   if (value && typeof value === 'object' && k in value) {
    //     value = value[k];
    //   } else {
    //     return null;
    //   }
    // }
    
    // return typeof value === 'string' ? value : null;
    return null; // Temporarily disabled until translations are implemented
  }

  applyTranslations() {
    // Update elements with data-i18n attribute
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
      const key = element.getAttribute('data-i18n');
      if (key) {
        const translation = this.getTranslation(key);
        if (translation) {
          // Preserve HTML structure for elements with complex content
          if (element.innerHTML.includes('<span>') || element.innerHTML.includes('<strong>')) {
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = translation;
            element.innerHTML = tempDiv.innerHTML;
          } else {
            element.textContent = translation;
          }
        }
      }
    });

    // Update placeholders
    const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
    placeholderElements.forEach(element => {
      const key = element.getAttribute('data-i18n-placeholder');
      if (key) {
        const translation = this.getTranslation(key);
        if (translation) {
          (element as HTMLInputElement | HTMLTextAreaElement).placeholder = translation;
        }
      }
    });

    // Update select options
    const optionElements = document.querySelectorAll('option[data-i18n]');
    optionElements.forEach(element => {
      const key = element.getAttribute('data-i18n');
      if (key) {
        const translation = this.getTranslation(key);
        if (translation) {
          element.textContent = translation;
        }
      }
    });

    // Update language buttons
    document.querySelectorAll('.language-btn').forEach(btn => {
      btn.classList.remove('active');
      if (btn.getAttribute('data-lang') === this.currentLang) {
        btn.classList.add('active');
      }
    });

    // Update HTML lang attribute
    document.documentElement.lang = this.currentLang;
    
    // Update page title
    const titleKey = this.currentLang === 'fr' ? 'page.title.fr' : 'page.title.en';
    const titleTranslation = this.getTranslation(titleKey);
    if (titleTranslation) {
      document.title = titleTranslation;
    }
  }
}
