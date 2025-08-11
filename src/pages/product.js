import '../toggleSidebar.js'
import '../cart/toggleCart.js'
import '../cart/setupCart.js'
import { formatedPrice, singleProductUrl } from '../utils.js'
import { addToCart } from '../cart/setupCart.js'

const imgDOM = document.querySelector('.single-product-img')
const titleDOM = document.querySelector('.product-title')
const companyDOM = document.querySelector('.product-company')
const priceDOM = document.querySelector('.product-price')
const descriptionDOM = document.querySelector('.product-desc')
const addToCartBtn = document.querySelector('.add-to-cart-btn')
const navTitle = document.querySelector('.single-product-nav-title')
let productID

const fetchProduct = async () => {
  const id = window.location.search

  const resp = await fetch(`${singleProductUrl}${id}`)
  const product = await resp.json()
  return product
}

window.addEventListener('DOMContentLoaded', async () => {
  try {
    const { id, fields } = await fetchProduct()
    const { company, description, name, price } = fields
    productID = id
    document.title = name
    imgDOM.src = fields.image[0].thumbnails.large.url
    titleDOM.textContent = name
    navTitle.textContent = name
    companyDOM.textContent = `By ${company}`
    priceDOM.textContent = formatedPrice(price)
    descriptionDOM.textContent = description
    addToCartBtn.setAttribute('data-id', productID)
  } catch (error) {
    console.log(error)
  }
  const loading = document.querySelector('.page-loading')
  loading.style.display = 'none'
})

addToCartBtn.addEventListener('click', (e) => {
  addToCart(e.currentTarget.dataset.id)
})
