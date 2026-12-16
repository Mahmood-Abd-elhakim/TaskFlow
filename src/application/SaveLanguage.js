export class SaveLanguage{
    constructor(languageRepository){
        this.languageRepository = languageRepository
    }
    execute(language){
        this.languageRepository.set(language)
    }
}