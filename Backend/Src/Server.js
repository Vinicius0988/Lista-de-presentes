const app = require('./App');

const dotenv = require('dotenv');

dotenv.config();

const PORT = process.env.PORT || 3333; 

app.listen(PORT, () => console.log(`Server runing or port ${PORT}`));
