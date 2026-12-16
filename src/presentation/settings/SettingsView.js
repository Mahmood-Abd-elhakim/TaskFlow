export class SettingsView{
    constructor(){
        this.appearance = document.querySelectorAll("#appearance label input")
        this.darkMode = document.querySelector("#darkMode input")
        this.lightMode = document.querySelector("#lightMode input")
        this.languageInputs = document.querySelectorAll("#language label input");
    }
    colortheme(handler){
        this.appearance.forEach(input => {
            input.addEventListener('change', (e) => {
                handler (e.target.value)
            })
        });
    }
    setSelectedTheme(theme){
        if(theme === 'dark'){
            this.darkMode.checked = true;
        } else if (theme === 'light'){
            this.lightMode.checked = true;
        }
    }
    language(handler) {
        this.languageInputs.forEach(input => {
            input.addEventListener('change', (e) => {
                handler(e.target.value);
            });
        });
    }
    setSelectedLanguage(language) {
        this.languageInputs.forEach(input => {
            input.checked = input.value === language;
        });
    }
}