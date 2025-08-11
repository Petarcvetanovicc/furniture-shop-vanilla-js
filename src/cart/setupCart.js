import { setLocalStorage, getLocalStorage, formatedPrice } from '../utils.js'
import { openCart } from '../cart/toggleCart.js'
import { findProduct } from '../store.js'
import { addToCartDOM } from './addToCartDOM.js'

const itemsCountTotalDOM = document.querySelector('.total-items-count')
const totalPriceDOM = document.querySelector('.cart-total-price')
const cartItemsContainer = document.querySelector('.cart-products-container')

let cart = getLocalStorage('cart')

export const addToCart = (id) => {
  const item = cart.find((item) => item.id === id)

  if (!item) {
    let product = findProduct(id)
    product = { ...product, amount: 1 }
    cart = [...cart, product]
    addToCartDOM(product)
  } else {
    const amount = increaseAmount(id)
    const items = [
      ...cartItemsContainer.querySelectorAll('.cart-single-item-count'),
    ]
    const newAmount = items.find((item) => item.dataset.id === id)
    newAmount.textContent = amount
  }
  setLocalStorage('cart', cart)
  displayItemsCountTotal()
  displayCartTotal()
  openCart()
}
function displayItemsCountTotal() {
  const amount = cart.reduce((total, item) => {
    total += item.amount

    return total
  }, 0)

  itemsCountTotalDOM.textContent = amount
}
function displayCartTotal() {
  const totalPrice = cart.reduce((total, item) => {
    total += item.amount * item.price
    return total
  }, 0)
  totalPriceDOM.textContent = `Total: ${formatedPrice(totalPrice)}`
}
function displayCartItems() {
  cartItemsContainer.innerHTML = cart
    .map(({ amount, id, image, name, price }) => {
      return `<article class="cart-product">
            <img
              src="${image}"
              alt="${name}"
            />
            <div class="cart-product-info">
              <h4>${name}</h4>
              <p>${formatedPrice(price)}</p>
              <button class="cart-remove-item" data-id="${id}">remove</button>
            </div>
            <div class="cart-num-of-items-container">
              <button data-id="${id}" class="increase-amount-btn"><i class="fa-solid fa-angle-up"></i></button>
              <span class="cart-single-item-count" data-id="${id}">${amount}</span>
              <button data-id="${id}" class="decrease-amount-btn"><i class="fa-solid fa-angle-down"></i></button>
            </div>
          </article>`
    })
    .join('')
}
function increaseAmount(id) {
  let newAmount
  cart = cart.map((item) => {
    if (item.id === id) {
      newAmount = item.amount + 1
      item = { ...item, amount: newAmount }
    }
    return item
  })
  return newAmount
}
function decreaseAmount(id) {
  let newAmount
  cart = cart.map((item) => {
    if (item.id === id) {
      newAmount = item.amount - 1
      item = { ...item, amount: newAmount }
    }
    return item
  })
  return newAmount
}
function removeItem(id) {
  cart = cart.filter((item) => item.id !== id)
}
function setupCartFunctionality() {
  cartItemsContainer.addEventListener('click', (e) => {
    const element = e.target
    const parent = element.parentElement
    const id = element.dataset.id
    const parentID = parent.dataset.id

    if (element.classList.contains('cart-remove-item')) {
      removeItem(id)
      element.parentElement.parentElement.remove()
    }

    if (parent.classList.contains('increase-amount-btn')) {
      const newAmount = increaseAmount(parentID)
      parent.nextElementSibling.textContent = newAmount
    }

    if (parent.classList.contains('decrease-amount-btn')) {
      const newAmount = decreaseAmount(parentID)
      if (newAmount < 1) {
        removeItem(parentID)
        parent.parentElement.parentElement.remove()
      } else {
        parent.previousElementSibling.textContent = newAmount
      }
    }
    setLocalStorage('cart', cart)
    displayItemsCountTotal()
    displayCartTotal()
  })
}
const init = () => {
  displayCartItems()
  displayItemsCountTotal()
  displayCartTotal()
  setupCartFunctionality()
}

init()
