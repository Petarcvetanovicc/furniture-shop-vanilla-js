import './src/toggleSidebar.js'
import './src/cart/toggleCart.js'
import './src/cart/setupCart.js'
import fetchProducts from './src/fetchProducts.js'
import { setupStore, store } from './src/store.js'
import displayProducts from './src/displayProducts.js'

window.addEventListener('DOMContentLoaded', async () => {
  const featuredProductsContainer = document.querySelector(
    '.featured-products-section .products-container'
  )
  const products = await fetchProducts()
  setupStore(products)
  const featuredProducts = store.filter((product) => product.featured)
  displayProducts(featuredProducts, featuredProductsContainer)
})
