export class GetTheme{
    constructor(themeRepository){
        this.themeRepository = themeRepository
    }
    execute(){
        const theme = this.themeRepository.get()
        return theme
    }
}