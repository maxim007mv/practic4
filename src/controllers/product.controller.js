const { readJson, writeJson, productsFilePath } = require("../utils/file-db");
const { validateProductData } = require("../utils/validators");
const { createId } = require("../utils/id");

async function createProduct(req, res, next) {
  try {
    const validationError = validateProductData(req.body);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const products = await readJson(productsFilePath);
    const product = {
      id: createId(),
      title: req.body.title.trim(),
      category: req.body.category.trim(),
      description: req.body.description.trim(),
      price: Number(req.body.price)
    };

    products.push(product);
    await writeJson(productsFilePath, products);

    return res.status(201).json({
      message: "Product created successfully",
      product
    });
  } catch (error) {
    return next(error);
  }
}

async function getProducts(req, res, next) {
  try {
    const products = await readJson(productsFilePath);

    return res.status(200).json({
      products
    });
  } catch (error) {
    return next(error);
  }
}

async function getProductById(req, res, next) {
  try {
    const products = await readJson(productsFilePath);
    const product = products.find((item) => item.id === req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json({
      product
    });
  } catch (error) {
    return next(error);
  }
}

async function updateProduct(req, res, next) {
  try {
    const validationError = validateProductData(req.body);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const products = await readJson(productsFilePath);
    const productIndex = products.findIndex((item) => item.id === req.params.id);

    if (productIndex === -1) {
      return res.status(404).json({ message: "Product not found" });
    }

    const updatedProduct = {
      id: products[productIndex].id,
      title: req.body.title.trim(),
      category: req.body.category.trim(),
      description: req.body.description.trim(),
      price: Number(req.body.price)
    };

    products[productIndex] = updatedProduct;
    await writeJson(productsFilePath, products);

    return res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct
    });
  } catch (error) {
    return next(error);
  }
}

async function deleteProduct(req, res, next) {
  try {
    const products = await readJson(productsFilePath);
    const productIndex = products.findIndex((item) => item.id === req.params.id);

    if (productIndex === -1) {
      return res.status(404).json({ message: "Product not found" });
    }

    const [deletedProduct] = products.splice(productIndex, 1);
    await writeJson(productsFilePath, products);

    return res.status(200).json({
      message: "Product deleted successfully",
      product: deletedProduct
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
};
