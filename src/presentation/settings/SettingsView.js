export class SettingsView{
    constructor(){
        this.appearance = document.querySelectorAll("#appearance label input")
        this.darkMode = document.querySelector("#darkMode input")
        this.lightMode = document.querySelector("#lightMode input")
    }
    colortheme(handler){
        this.appearance.forEach(input => {
            input.addEventListener('change', (e) => {
                document.documentElement.dataset.theme = e.target.value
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
}