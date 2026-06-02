import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import userRoutes from './routes/user.js';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';

// Configurar dotenv
dotenv.config();

// Conectar a MongoDB Atlas
connectDB();

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('hola mundo');
});

// Registrar ruta para documentación de Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Registrar rutas
app.use('/aoi/users', userRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Servidor activo y escuchando en el puerto ${PORT}`);
    console.log(`Documentación de la API disponible en: http://localhost:${PORT}/api-docs`);
});