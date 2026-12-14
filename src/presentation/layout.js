const navDropdownBtn = document.querySelector('.sidebar .sidebar-header span')
const navDropdown = document.querySelector('.sidebar nav')
const closeNavDropdownBtn = document.querySelector('.sidebar nav ul span')

navDropdownBtn.addEventListener('click', function(){
    navDropdown.classList.toggle('active')
})

closeNavDropdownBtn.addEventListener('click', function(){
    navDropdown.classList.remove('active')
})


const dropdownBtn = document.querySelector('#dropdown-btn')
const dropdownContent = document.querySelector('.dropdown-Content')
const dropdownClose = document.querySelector('.dropdown-close')

dropdownBtn.addEventListener('click', function(){
    dropdownContent.classList.toggle('active')
})

dropdownClose.addEventListener('click', function(){
    dropdownContent.classList.remove('active')
})