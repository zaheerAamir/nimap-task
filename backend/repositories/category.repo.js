import prisma from "../util/db.js";

/**
  * @param {string} CategoryName 
**/
export async function createCategoryRepo(categoryName) {

  try {

    const result = await prisma.category.findFirst({ where: { CategoryName: categoryName } })
    if (result) {
      throw new Error("Category Already Exists!!")
    }

    return await prisma.category.create({
      data: {
        CategoryName: categoryName
      }
    })

  } catch (err) {
    throw new Error(err.message);
  }

}

export async function getAllCategoryRepo() {

  try {

    return await prisma.category.findMany({});

  } catch (err) {
    throw new Error(err.message)
  }

}

/**
  * @param {number} id 
  * **/
export async function getCategoryRepo(id) {

  try {

    const result = await prisma.category.findUnique({ where: { CategoryId: id } });

    if (result == null || !result) {
      throw new Error(`Category with id: ${id} does not exist!!`)
    }

    return result

  } catch (err) {
    throw new Error(err.message);
  }
}

/**
  * @param {number} id 
  * @param {string} categoryName 
  * **/
export async function updateCategoryRepo(id, categoryName) {

  try {

    const category = await prisma.category.findUnique({ where: { CategoryId: id } })

    if (!category || category === null) {
      throw new Error("Category does not exist!!")
    }

    await prisma.category.update({ where: { CategoryId: id }, data: { CategoryName: categoryName } })

  } catch (err) {
    throw new Error(err.message)
  }

}

/**
  * @param {number} id 
  * **/
export async function deleteCategoryRepo(id) {

  try {

    const category = await prisma.category.findUnique({ where: { CategoryId: id } })

    if (!category || category === null) {
      throw new Error("Category does not exist!!")
    }

    await prisma.category.delete({ where: { CategoryId: id } })

  } catch (err) {
    throw new Error(err.message)
  }
}
