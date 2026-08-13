const express = require('express');
const router = express.Router();

// Import the product controller
const productController = require('../Controllers/ProductController');


// Define the routes
router.post('/createproducts', productController.createProduct);

router.put('/updateproducts/:id', productController.updateProduct);

router.get('/getproductby/:id', productController.getProductById);

router.get('/getallproducts', productController.getAllProducts);

router.delete('/deleteproducts/:id', productController.deleteProduct);


// Export the router to be used in other files
module.exports = router;