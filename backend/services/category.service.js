import { createCategoryRepo, deleteCategoryRepo, getAllCategoryRepo, getCategoryRepo, updateCategoryRepo } from "../repositories/category.repo.js";

/**
  * @param {string} categoryName 
**/
export async function createCategoryService(categoryName) {

  try {

    return await createCategoryRepo(categoryName)

  } catch (err) {
    throw new Error(err.message);
  }

}

export async function getAllCategoryService() {

  try {

    return await getAllCategoryRepo()

  } catch (err) {
    throw new Error(err.message)
  }

}

/**
  * @param {number} id 
  * **/
export async function getCategoryService(id) {

  try {

    return await getCategoryRepo(id)

  } catch (err) {
    throw new Error(err.message);
  }

}

/**
  * @param {number} id 
  * @param {string} categoryName 
  * **/
export async function updateCategoryService(id, categoryName) {

  try {

    return await updateCategoryRepo(id, categoryName)

  } catch (err) {
    throw new Error(err.message);
  }

}

/**
  * @param {number} id 
  * **/
export async function deleteCategoryService(id) {

  try {

    return await deleteCategoryRepo(id)

  } catch (err) {
    throw new Error(err.message);
  }

}
