import {LanguageRepository } from '../domain/languageRepository.js'

export class LocalStorageLanguageRepository extends LanguageRepository{
    constructor(){
        super();
        this.storageKey = "taskflow_language";

    }
    get(){
        const data = localStorage.getItem(this.storageKey)

        return data ? data : "en";
    }
    set( language){
        localStorage.setItem(this.storageKey, language)
    }
}