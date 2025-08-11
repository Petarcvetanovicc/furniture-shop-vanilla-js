import displayProducts from '../displayProducts.js'
import { store } from '../store.js'

const companiesFilter = () => {
  const btnsContainer = document.querySelector('.companies-btns')
  const productsContainer = document.querySelector('.products-container')
  let products = [...store]

  const companies = [
    'all',
    ...new Set(products.map((product) => product.company)),
  ]

  btnsContainer.innerHTML = companies
    .map((company) => {
      return `<li><button data-label="${company}">${company}</button></li>`
    })
    .join('')

  const btns = btnsContainer.querySelectorAll('button')

  btns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const company = e.currentTarget.dataset.label
      products = [...store].filter((product) => product.company === company)
      if (company === 'all') {
        products = [...store]
      }
      displayProducts(products, productsContainer)
    })
  })
}

export default companiesFilter
