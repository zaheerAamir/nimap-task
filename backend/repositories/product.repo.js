import prisma from "../util/db.js"

/**
  * @param {string} ProductName 
  * @param {number} CategoryId 
  * **/
export async function createProductRepo(ProductName, CategoryId) {

  try {

    const find = await prisma.category.findUnique({ where: { CategoryId: CategoryId } })
    if (!find) {
      throw new Error(`Category with category id: ${CategoryId} does not exist!!`)
    }

    const create = await prisma.products.create({
      data: { ProductName: ProductName, category: { connect: { CategoryId: CategoryId } } },
      include: { category: true }
    })
    return create;

  } catch (err) {
    throw new Error(err.message)
  }
}

/**
  * @param {number} start 
  * @param {number} take 
  * **/
export async function getAllProductRepo(start, take) {

  try {

    return await prisma.products.findMany({
      skip: start - 1,
      take: take,
      include: {
        category: true
      }
    })

  } catch (err) {
    throw new Error(err.message)
  }

}


/**
  * @param {number} id 
  * **/
export async function getProductRepo(id) {

  try {

    const res = await prisma.products.findUnique({
      where: { ProductId: id },
      include: { category: true }
    })

    if (!res) {
      throw new Error(`Product with ProductId: ${id} does not exist!!`)
    }

    return res

  } catch (err) {
    throw new Error(err.message)
  }

}

/**
  * @param {number} productId 
  * @param {string} productName 
  * @param {number} categoryId 
  * **/
export async function updateProductRepo(productId, productName, categoryId) {

  try {
    const data = {}

    const find = await prisma.products.findUnique({ where: { ProductId: productId } })
    if (!find) {
      throw new Error(`Product with ProductId: ${productId} does not exist!!`)
    }


    if (productName) {
      data.ProductName = productName
    }
    if (categoryId) {
      data.category = {
        connect: { CategoryId: categoryId }
      }
    }

    if (Object.keys(data).length === 0) {
      throw new Error("No fields provided to update");
    }

    return await prisma.products.update({
      where: { ProductId: productId },
      data
    })


  } catch (err) {
    throw new Error(err.message)
  }
}

/**
  * @param {number} productId 
  * **/
export async function deleteProductRepo(productId) {
  try {

    const find = await prisma.products.findUnique({ where: { ProductId: productId } })
    if (!find) {
      throw new Error(`Product with ProductId: ${productId} does not exist!!`)
    }

    return await prisma.products.delete({ where: { ProductId: productId } })

  } catch (err) {
    throw new Error(err.message)
  }
}
