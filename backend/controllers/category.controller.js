import express from "express";
import { createCategoryService, deleteCategoryService, getAllCategoryService, getCategoryService, updateCategoryService } from "../services/category.service.js";

/**
  * @param {express.Request} req 
  * @param {express.Response} res 
**/
export async function healthCheck(req, res) {
  try {

    return res.status(200).json({ "message": "Server is healthy!!" });

  } catch (err) {
    return res.status(400).json({ "message": err.message });
  }
}

/**
  * @param {express.Request} req 
  * @param {express.Response} res 
**/
export async function createCategoryController(req, res) {

  try {

    const { categoryName } = req.body || {}

    if (!categoryName || typeof categoryName !== 'string') {
      return res.status(400).json({ "message": "Invalid Category Name!! Please provide a valid category name!" })
    }

    const result = await createCategoryService(categoryName)

    return res.status(201).json(result);

  } catch (err) {
    return res.status(400).json({ "message": err.message });
  }

}

/**
  * @param {express.Request} req 
  * @param {express.Response} res 
  * **/
export async function getAllCategoryController(req, res) {

  try {

    const result = await getAllCategoryService()

    return res.status(200).json(result)

  } catch (err) {
    return res.status(400).json({ "message": err.message })
  }

}

/**
  * @param {express.Request} req 
  * @param {express.Response} res 
  * **/
export async function getCategoryController(req, res) {

  try {

    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ "message": "Please provide category id!!" })
    }

    const result = await getCategoryService(Number(id))
    return res.status(200).json(result);

  } catch (err) {
    return res.status(400).json({ "message": err.message });
  }

}

/**
  * @param {express.Request} req 
  * @param {express.Response} res 
  * **/
export async function updateCategoryController(req, res) {

  try {

    const { id } = req.params;
    const { CategoryName } = req.body || {};

    if (!id) {
      return res.status(400).json({ "message": "Please provide category id!!" })
    }

    if (!CategoryName || typeof CategoryName !== 'string') {
      return res.status(400).json({ "message": "Invalid Category Name!! Please provide a valid category name!" })
    }

    await updateCategoryService(Number(id), CategoryName)
    return res.sendStatus(204);

  } catch (err) {
    return res.status(400).json({ "message": err.message });
  }

}

/**
  * @param {express.Request} req 
  * @param {express.Response} res 
  * **/
export async function deleteCategoryController(req, res) {

  try {

    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ "message": "Please provide category id!!" })
    }

    await deleteCategoryService(Number(id))
    return res.sendStatus(204)


  } catch (err) {
    return res.status(400).json({ "message": err.message })
  }
}
