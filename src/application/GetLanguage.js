export class GetLanguage{
    constructor(languageRepository){
        this.languageRepository = languageRepository
    }
    execute(){
        const language = this.languageRepository.get()
        return language
    }
}