const express = require('express');
const router = express.Router();
const foodController = require('../controllers/foodController');

router.get('/getfoods', foodController.getFoods);
router.post('/addfood', foodController.addFood);
router.get('/search', foodController.searchFoods);

module.exports = router;