//config\db.js
import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const connString = process.env.MONGO_URI;
        if (!connString || connString.trim() === '') {
            console.error('\x1b[31m%s\x1b[0m', 'ERROR: La variable MONGO_URI en el archivo .env está vacía.');
            console.error('\x1b[33m%s\x1b[0m', 'Por favor, rellena MONGO_URI con tu cadena de conexión de MongoDB Atlas.');
            return; // No terminamos el proceso inmediatamente para que el servidor pueda arrancar y mostrar el aviso, o podemos salir.
        }
        const conn = await mongoose.connect(connString);
        console.log(`\x1b[32m%s\x1b[0m`, `MongoDB Atlas Conectado: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error al conectar a MongoDB Atlas: ${error.message}`);
        process.exit(1);
    }
};

export default connectDB;
