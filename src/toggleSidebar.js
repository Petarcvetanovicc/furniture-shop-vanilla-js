const menuBtn = document.querySelector('.menu-btn')
const closeMenuBtn = document.querySelector('.close-menu-btn')
const sidebarOverlay = document.querySelector('.sidebar-overlay')

menuBtn.addEventListener('click', () => {
  sidebarOverlay.classList.add('show-sidebar')
})

closeMenuBtn.addEventListener('click', () => {
  sidebarOverlay.classList.remove('show-sidebar')
})
