const allProductsUrl = 'https://www.course-api.com/javascript-store-products'
// temporary single product
// 'https://www.course-api.com/javascript-store-single-product?id=rec43w3ipXvP28vog'
const singleProductUrl =
  'https://www.course-api.com/javascript-store-single-product'

const setLocalStorage = (key, items) => {
  localStorage.setItem(key, JSON.stringify(items))
}

const getLocalStorage = (item) => {
  let items = localStorage.getItem(item)
  if (items) {
    items = JSON.parse(localStorage.getItem(item))
  } else {
    items = []
  }

  return items
  // return JSON.parse(localStorage.getItem('store'))
}

const formatedPrice = (price) => {
  const newPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format((price / 100).toFixed(2))

  return newPrice
}

export {
  allProductsUrl,
  singleProductUrl,
  setLocalStorage,
  getLocalStorage,
  formatedPrice,
}
