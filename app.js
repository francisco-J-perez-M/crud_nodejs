//app.js
import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import userRoutes from './routes/user.js';

// Configurar dotenv
dotenv.config();

// Conectar a MongoDB Atlas
connectDB();

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('hola mundo');
});

// Registrar rutas
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Servidor activo y escuchando en el puerto ${PORT}`);
});