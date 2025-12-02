const express = require('express')
const {getallbooks,getallbooksbyid,addbooks,updatebook,deletbook} = require('../controllers/book-controlers.js')
const router = express.Router()

router.get('/get',getallbooks);
router.get('/get/:id',getallbooksbyid);
router.post('/add',addbooks);
router.put('/put/:id',updatebook)
router.delete('/delete/:id',deletbook)
module.exports = router

