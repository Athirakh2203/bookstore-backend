const express = require('express')
const userController = require('../controllers/userController')
const bookController = require('../controllers/bookController')
const jwtMiddleware = require('../middleware/jwtMiddleware')
const multerConfig = require('../middleware/multerMiddleware')
const AdminjwtMiddleware = require('../middleware/AdminjwtMiddleware')


const route = express.Router()

route.post('/api/register',userController.userRegister)


route.post('/api/login', userController.userLogin);

route.post('/api/google-login',userController.googleLogin)

route.post('/api/add-book',jwtMiddleware,multerConfig.array('UploadedImages',3),bookController.addBook)

route.get('/api/getBooks',jwtMiddleware,bookController.getBooks)

route.get('/api/getHomeBooks',bookController.getHomeBooks)

route.get('/api/viewBook/:id',jwtMiddleware,bookController.viewBook)

route.get('/api/getUser', AdminjwtMiddleware, userController.getUser);

route.get('/api/getBooks',AdminjwtMiddleware,bookController.getBooks);

route.put('/api/updateAdmin',AdminjwtMiddleware,multerConfig.single('profile'),userController.updateAdmin)

route.get('/api/getAdmin',AdminjwtMiddleware,userController.getAdmin)

route.put('/api/updateUser',jwtMiddleware,multerConfig.single('profile'),userController.updateUser)

route.get('/api/getUsers',jwtMiddleware,userController.getUsers)

route.put('/api/makePayment',jwtMiddleware,bookController.buyBook)




module.exports = route