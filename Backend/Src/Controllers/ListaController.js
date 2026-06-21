const ListaModel = require('../Models/ListaModels');

const getAll = async (request, response) => {

    
    const Lista = await ListaModel.getAll();

    return response.status(200).json(Lista);
};


module.exports = {
    getAll
};