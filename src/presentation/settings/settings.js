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
    document.documentElement.dataset.theme = theme;
});

const currentThem = getTheme.execute()
settingsView.setSelectedTheme(currentThem)
