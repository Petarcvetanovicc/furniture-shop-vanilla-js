import displayProducts from '../displayProducts.js'
import { store } from '../store.js'

const searchFilter = () => {
  const textInput = document.querySelector('.search-input')
  const productsContainer = document.querySelector('.products-container')
  textInput.parentElement.addEventListener('submit', (e) => e.preventDefault())
  textInput.addEventListener('keyup', (e) => {
    const value = e.currentTarget.value.toLowerCase()
    const filteredProducts = [...store].filter((product) =>
      product.name.includes(value)
    )
    displayProducts(filteredProducts, productsContainer)
  })
}

export default searchFilter
