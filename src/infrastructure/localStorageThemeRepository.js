import { ThemeRepository } from '../domain/themeRepository.js';

export class LocalStorageThemeRepository extends ThemeRepository {

    constructor(){
        super();
        this.storageKey = "theme_color";
    }
    get() {
        const data = localStorage.getItem(this.storageKey);

        return data ? data : 'dark';
    }
    set(theme) {
        localStorage.setItem(
            this.storageKey,
            theme
        )
    }

}