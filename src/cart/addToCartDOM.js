import { formatedPrice } from '../utils.js'

const cartItemsContainer = document.querySelector('.cart-products-container')

export const addToCartDOM = ({ amount, id, image, name, price }) => {
  const article = document.createElement('article')
  article.setAttribute('data-id', id)
  article.innerHTML = `<article class="cart-product">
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

  cartItemsContainer.appendChild(article)
}
