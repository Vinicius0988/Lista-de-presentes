const express = require('express');
const ListaController = require('./Controllers/ListaController');


const router = express.Router();

router.get('/Lista', ListaController.getAll);


module.exports = router;