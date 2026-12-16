import { LocalStorageThemeRepository } from "../../infrastructure/localStorageThemeRepository.js";
    const themeRepository = new LocalStorageThemeRepository();

import { SaveTheme } from "../../application/SaveTheme.js"
    const saveTheme = new SaveTheme(themeRepository);

import { GetTheme } from '../../application/GetTheme.js';
    const getTheme = new GetTheme(themeRepository);

import { SettingsView } from '../settings/SettingsView.js'
    const settingsView = new SettingsView()

settingsView.colortheme((theme) => {
    saveTheme.execute(theme);
    document.startViewTransition(() => {
        document.documentElement.dataset.theme = theme
    })
});
const currentThem = getTheme.execute()
settingsView.setSelectedTheme(currentThem)


import { LocalStorageLanguageRepository } from "../../infrastructure/localStorageLanguageRepository.js";
import { SaveLanguage } from "../../application/SaveLanguage.js";
import { translations } from "../language/translations.js";
import { LanguageView } from "../language/LanguageView.js";
import { GetLanguage } from "../../application/GetLanguage.js";

const languageRepository = new LocalStorageLanguageRepository();

const getLanguage = new GetLanguage(languageRepository);
const currentLanguage = getLanguage.execute();

const saveLanguage = new SaveLanguage(languageRepository);
const languageView = new LanguageView(translations);

settingsView.setSelectedLanguage(currentLanguage);

settingsView.language((language) => {
    saveLanguage.execute(language);

    document.startViewTransition(() => {
        languageView.render(language);
    });
});