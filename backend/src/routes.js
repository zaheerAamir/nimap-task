import express from "express";
import { createCategoryController, deleteCategoryController, getAllCategoryController, getCategoryController, healthCheck, updateCategoryController } from "../controllers/category.controller.js";
import { createProductController, deleteProductController, getAllProductsController, getProductController, updateProductController } from "../controllers/product.controller.js";

/**
  * @param {express.Express} app 
  * **/
function routes(app) {

  app.get("/healthCheck", healthCheck);

  //Category
  app.post("/categories", createCategoryController)
  app.get("/categories", getAllCategoryController)
  app.get("/categories/:id", getCategoryController)
  app.put("/categories/:id", updateCategoryController)
  app.delete("/categories/:id", deleteCategoryController)

  //Products
  app.post("/products", createProductController)
  app.get("/products", getAllProductsController)
  app.get("/products/:id", getProductController)
  app.patch("/products/:id", updateProductController)
  app.delete("/products/:id", deleteProductController)

}

export default routes;
