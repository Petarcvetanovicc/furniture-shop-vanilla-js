import '../toggleSidebar.js'
import '../cart/toggleCart.js'
import '../cart/setupCart.js'
import displayProducts from '../displayProducts.js'
import { setupStore, store } from '../store.js'
import companiesFilter from '../filters/companies.js'
import searchFilter from '../filters/search.js'
import priceFilter from '../filters/price.js'
import fetchProducts from '../fetchProducts.js'
window.addEventListener('DOMContentLoaded', async () => {
  const productsContainer = document.querySelector('.products-container')
  const loading = document.querySelector('.page-loading')

  if (store.length < 1) {
    const products = await fetchProducts()
    setupStore(products)
  }

  displayProducts(store, productsContainer)
  companiesFilter()
  searchFilter()
  priceFilter()

  loading.style.display = 'none'
})
