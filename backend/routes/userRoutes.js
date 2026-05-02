const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.post('/create', userController.register);
router.post('/login', userController.login);
router.get('/', verifyToken, userController.getAllUsers);
router.get('/:id', verifyToken, userController.getUserById);
router.put('/update/:id', verifyToken, userController.getUserUpdate);
router.delete('/delete/:id', verifyToken, userController.getUserDelete);

module.exports = router;
