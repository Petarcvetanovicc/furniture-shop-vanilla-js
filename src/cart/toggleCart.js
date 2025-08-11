const cartBtn = document.querySelector('.cart-btn')
const closeCartBtn = document.querySelector('.close-cart-btn')
const cartOverlay = document.querySelector('.cart-overlay')

cartBtn.addEventListener('click', () => {
  cartOverlay.classList.add('show-cart')
})

closeCartBtn.addEventListener('click', () => {
  cartOverlay.classList.remove('show-cart')
})

export const openCart = () => {
  cartOverlay.classList.add('show-cart')
}
