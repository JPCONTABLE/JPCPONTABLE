require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

// rutas
app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/companies', require('./src/routes/companies'));
app.use('/api/transactions', require('./src/routes/transactions'));
app.use('/api/reports', require('./src/routes/reports'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor backend corriendo en puerto ${PORT}`));
