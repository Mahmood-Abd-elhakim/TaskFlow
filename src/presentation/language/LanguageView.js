export class LanguageView {
    constructor(translations){
        this.translations = translations;
        this.fullData = document.querySelectorAll('[data-i18n]');
    }

    render(language){
        this.fullData.forEach (data => {
            const key = data.getAttribute('data-i18n');
            if (data.hasAttribute("placeholder")) {
                data.placeholder = this.translations[language][key]; 
            } else {
                data.textContent = this.translations[language][key]; 
            }
        });
        document.documentElement.lang = language;
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    }
}

