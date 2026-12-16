const navDropdownBtn = document.querySelector('.sidebar .sidebar-header span')
const navDropdown = document.querySelector('.sidebar nav')
const closeNavDropdownBtn = document.querySelector('.sidebar nav ul span')

navDropdownBtn.addEventListener('click', function(){
    navDropdown.classList.toggle('active')
})

closeNavDropdownBtn.addEventListener('click', function(){
    navDropdown.classList.remove('active')
})

// ==============================
const dropdownBtn = document.querySelector('#dropdown-btn')
const dropdownContent = document.querySelector('.dropdown-Content')
const dropdownClose = document.querySelector('.dropdown-close')

dropdownBtn.addEventListener('click', function(){
    dropdownContent.classList.toggle('active')
})

dropdownClose.addEventListener('click', function(){
    dropdownContent.classList.remove('active')
})

// ==============================
import { LocalStorageThemeRepository } from "../infrastructure/localStorageThemeRepository.js"
    const themeRepository = new LocalStorageThemeRepository();

import { GetTheme } from "../application/GetTheme.js"
    const getTheme = new GetTheme(themeRepository);

const currentThem = getTheme.execute()
document.documentElement.dataset.theme = currentThem;

// ==============================
import { LocalStorageLanguageRepository } from "../infrastructure/localStorageLanguageRepository.js"
    const languageRepository = new LocalStorageLanguageRepository();

import { GetLanguage } from "../application/GetLanguage.js"
    const getLanguage = new GetLanguage(languageRepository);

import { translations } from "./language/translations.js";

import { LanguageView } from "./language/LanguageView.js";

const languageView = new LanguageView(translations);

const currentLanguage = getLanguage.execute();
languageView.render(currentLanguage);

