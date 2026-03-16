const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) =>{
    res.json({status: 'ok'});
})

app.use('/api/auth', require('./routes/auth'));
app.use('/api/portfolio', require('./routes/portfolio'));
app.use('/api/portfolio/:portfolioId/stocks', require('./routes/stock'))

//error handing
app.use((err, req, res, next) =>{
    console.log(err);
    res.status(500).json({error: err});
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});