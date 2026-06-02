import swaggerJSDoc from 'swagger-jsdoc';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Express CRUD API con MongoDB Atlas',
            version: '1.0.0',
            description: 'Documentación interactiva de la API de usuarios utilizando Swagger y Mongoose',
            contact: {
                name: 'Desarrollador'
            }
        },
        servers: [
            {
                url: 'http://localhost:5000',
                description: 'Servidor Local'
            }
        ]
    },
    apis: ['./routes/*.js'] // Escanear archivos de rutas para documentar endpoints
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
