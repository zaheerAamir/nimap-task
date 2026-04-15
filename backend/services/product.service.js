import { createProductRepo, deleteProductRepo, getAllProductRepo, getProductRepo, updateProductRepo } from "../repositories/product.repo.js"

/**
  * @param {string} ProductName 
  * @param {number} CategoryId 
  * **/
export async function createProductService(ProductName, CategoryId) {

  try {

    return await createProductRepo(ProductName, CategoryId)

  } catch (err) {
    throw new Error(err.message)
  }
}

/**
  * @param {number} page 
  * @param {number} pageSize 
  * **/
export async function getAllProductService(page, pageSize) {

  try {

    const start = (page - 1) * pageSize + 1
    const end = page * pageSize

    return await getAllProductRepo(start, pageSize)

  } catch (err) {
    throw new Error(err.message)
  }
}

/**
  * @param {number} id 
  * **/
export async function getProductService(id) {

  try {

    return await getProductRepo(id)

  } catch (err) {
    throw new Error(err.message)
  }
}

/**
  * @param {number} productId 
  * @param {string} productName 
  * @param {number} categoryId 
  * **/
export async function updateProductService(productId, productName, categoryId) {

  try {

    return await updateProductRepo(productId, productName, categoryId)

  } catch (err) {
    throw new Error(err.message)
  }

}

/**
  * @param {number} productId 
  * **/
export async function deleteProductService(productId) {
  try {
    return await deleteProductRepo(productId)

  } catch (err) {
    throw new Error(err.message)
  }
}
