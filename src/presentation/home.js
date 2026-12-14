const dropdownBtn = document.querySelector('#dropdown-btn')
const dropdownContent = document.querySelector('.dropdown-Content')
const dropdownClose = document.querySelector('.dropdown-close')

dropdownBtn.addEventListener('click', function(){
    dropdownContent.classList.toggle('active')
})

dropdownClose.addEventListener('click', function(){
    dropdownContent.classList.remove('active')
})


const addTaskBtm =  document.querySelector('.welcome button')
const addTaskDialog = document.querySelector('dialog.task-form')
const closeTaskDialog = document.querySelector('dialog.task-form .header span')
const closeTaskDialogBtn = document.querySelector('dialog.task-form button[type=button]')

addTaskDialog.addEventListener('click', function(event) {
    if(event.target === addTaskDialog){
        addTaskDialog.close()
    }
})

addTaskBtm.addEventListener('click', function(){
    addTaskDialog.showModal()
})

closeTaskDialog.addEventListener('click', function(){
    addTaskDialog.close()
})

closeTaskDialogBtn.addEventListener('click', function(){
    addTaskDialog.close()
})

const navDropdownBtn = document.querySelector('.sidebar .sidebar-header span')
const navDropdown = document.querySelector('.sidebar nav')
const closeNavDropdownBtn = document.querySelector('.sidebar nav ul span')

navDropdownBtn.addEventListener('click', function(){
    navDropdown.classList.toggle('active')
})

closeNavDropdownBtn.addEventListener('click', function(){
    navDropdown.classList.remove('active')
})

