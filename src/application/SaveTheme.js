export class SaveTheme{
    constructor(themeRepository){
        this.themeRepository = themeRepository
    }
    execute(theme){
        this.themeRepository.set(theme)
    }
}