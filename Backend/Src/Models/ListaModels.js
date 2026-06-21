const connection = require('./Connection');




const getAll = async () => {
    const Lista = await connection.execute('SELECT * FROM Lista');
    return Lista[0];
};

module.exports = {
    getAll
};

