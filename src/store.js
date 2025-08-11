import { getLocalStorage, setLocalStorage } from './utils.js'

let store = getLocalStorage('store')

const setupStore = (products) => {
  store = products.map((product) => {
    const { id, fields } = product
    const { featured, name, price, image: img, company } = fields
    const image = img[0].thumbnails.large.url

    return { id, featured, name, price, image, company }
  })
  setLocalStorage('store', store)
}

const findProduct = (id) => {
  const product = store.find((product) => product.id === id)
  return product
}

export { store, setupStore, findProduct }
