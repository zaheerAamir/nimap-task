import express from "express";
import { createProductService, deleteProductService, getAllProductService, getProductService, updateProductService } from "../services/product.service.js";

/**
  * @param {express.Request} req 
  * @param {express.Response} res 
  * **/
export async function createProductController(req, res) {

  try {

    const { ProductName, CategoryId } = req.body || {}
    if (!ProductName || typeof ProductName !== 'string') {
      return res.status(400).json({ "message": "Invalid ProductName!!" })
    }
    if (!CategoryId || typeof CategoryId !== 'number') {
      return res.status(400).json({ "message": "Invalid CategoryId!!" })
    }

    const result = await createProductService(ProductName, Number(CategoryId))
    return res.status(201).json(result)

  } catch (err) {
    return res.status(400).json({ "message": err.message })
  }
}

/**
  * @param {express.Request} req 
  * @param {express.Response} res 
  * **/
export async function getAllProductsController(req, res) {

  try {

    const { page, pageSize } = req.query
    if (!page || !pageSize) {
      return res.status(400).json({ "message": "Please Provide page and pageSize!!" })
    }

    const result = await getAllProductService(Number(page), Number(pageSize))
    return res.status(200).json(result)

  } catch (err) {
    return res.status(400).json({ "message": err.message })
  }

}


/**
  * @param {express.Request} req 
  * @param {express.Response} res 
  * **/
export async function getProductController(req, res) {

  try {

    const { id } = req.params
    const result = await getProductService(Number(id))
    return res.status(200).json(result)

  } catch (err) {
    return res.status(400).json({ "message": err.message })
  }
}

/**
  * @param {express.Request} req 
  * @param {express.Response} res 
  * **/
export async function updateProductController(req, res) {
  try {

    const { id } = req.params
    const { productName, categoryId } = req.body || {}

    if (!productName && !categoryId) {
      return res.status(400).json({ "message": "No feilds provided for update!!" })
    }

    await updateProductService(Number(id), productName, categoryId)
    return res.sendStatus(204)


  } catch (err) {
    return res.status(400).json({ "message": err.message })
  }
}

/**
  * @param {express.Request} req 
  * @param {express.Response} res 
  * **/
export async function deleteProductController(req, res) {

  try {

    const { id } = req.params
    await deleteProductService(Number(id))
    return res.sendStatus(204)

  } catch (err) {
    return res.status(400).json({ "message": err.message })
  }

}
