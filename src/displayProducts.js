import { formatedPrice } from './utils.js'
import { openCart } from './cart/toggleCart.js'
import { addToCart } from './cart/setupCart.js'

const displayProducts = (products, container) => {
  if (products.length < 1) {
    container.innerHTML = `<h2 class="filters-error">sorry, no products matched your search</h2>`
    return
  }

  container.innerHTML = products
    .map((product) => {
      const { id, name, price, image } = product

      return `<article class="single-product">
            <div class="img-container">
              <img
                src="${image}"
                alt="${name}"
              />
              <div class="look-cart-icons-container">
                <a href="./product.html?id=${id}"
                  ><i class="fa-solid fa-magnifying-glass"></i
                ></a>
                <button data-id="${id}" class="btn"><i class="fa-solid fa-cart-shopping"></i></button>
              </div>
            </div>
            <h4>${name}</h4>
            <p>${formatedPrice(price)}</p>
          </article>`
    })
    .join('')

  const btns = container.querySelectorAll('button')
  btns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      addToCart(e.currentTarget.dataset.id)
    })
  })
}

export default displayProducts
