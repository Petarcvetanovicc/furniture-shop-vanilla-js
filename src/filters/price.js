import { store } from '../store.js'
import displayProducts from '../displayProducts.js'
import { formatedPrice } from '../utils.js'

const priceFilter = () => {
  const productsContainer = document.querySelector('.products-container')
  const inputRange = document.querySelector('.price-range')
  const priceValueDOM = document.querySelector('.price-value')

  const prices = store.map((item) => item.price)
  const maxPrice = Math.max(...prices)

  inputRange.max = parseInt(maxPrice)
  inputRange.value = parseInt(maxPrice)
  priceValueDOM.textContent = `${formatedPrice(maxPrice)}`

  inputRange.addEventListener('input', (e) => {
    const value = parseInt(e.currentTarget.value)
    priceValueDOM.textContent = `${formatedPrice(value)}`
    const products = [...store].filter((product) => product.price <= value)

    displayProducts(products, productsContainer)
  })
}

export default priceFilter
