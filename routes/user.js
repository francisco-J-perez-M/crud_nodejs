import express from 'express';
const route = express.Router();

import { 
    createUser, 
    getUsers, 
    getUserById, 
    updateUser, 
    deleteUser 
} from '../controllers/userController.js';

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - name
 *         - email
 *       properties:
 *         _id:
 *           type: string
 *           description: ID autogenerado único por MongoDB
 *           example: 60d21b4667d0d8992e610c85
 *         name:
 *           type: string
 *           description: Nombre completo del usuario
 *           example: Francisco Pérez
 *         email:
 *           type: string
 *           description: Correo electrónico del usuario (debe ser único)
 *           example: francisco@gmail.com
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Fecha y hora de creación automática del registro
 *           example: 2026-05-30T13:48:50.000Z
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Fecha y hora de la última modificación del registro
 *           example: 2026-05-30T13:50:00.000Z
 */

/**
 * @swagger
 * /aoi/users:
 *   post:
 *     summary: Crear un nuevo usuario
 *     description: Registra un nuevo usuario en la base de datos de MongoDB Atlas
 *     tags: [Usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nombre del usuario
 *                 example: Francisco Pérez
 *               email:
 *                 type: string
 *                 description: Correo electrónico (debe ser único)
 *                 example: francisco@gmail.com
 *     responses:
 *       201:
 *         description: Usuario creado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: usuario creado
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: Error en la validación o datos duplicados
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: E11000 duplicate key error collection...
 */
route.post('/', createUser);

/**
 * @swagger
 * /aoi/users:
 *   get:
 *     summary: Obtener todos los usuarios
 *     description: Obtiene la lista completa de usuarios registrados en MongoDB Atlas
 *     tags: [Usuarios]
 *     responses:
 *       200:
 *         description: Lista de usuarios obtenida con éxito
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 count:
 *                   type: integer
 *                   example: 1
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *       500:
 *         description: Error interno del servidor
 */
route.get('/', getUsers);

/**
 * @swagger
 * /aoi/users/{id}:
 *   get:
 *     summary: Obtener un usuario por ID
 *     description: Busca y retorna un único usuario de la base de datos a partir de su ID
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID único del usuario en MongoDB
 *         example: 60d21b4667d0d8992e610c85
 *     responses:
 *       200:
 *         description: Usuario encontrado y retornado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: ID de formato inválido o error en la consulta
 *       404:
 *         description: El usuario con el ID especificado no existe
 */
route.get('/:id', getUserById);

/**
 * @swagger
 * /aoi/users/{id}:
 *   put:
 *     summary: Actualizar un usuario por ID
 *     description: Modifica los datos de un usuario existente a partir de su ID
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID único del usuario en MongoDB
 *         example: 60d21b4667d0d8992e610c85
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Francisco Pérez Actualizado
 *               email:
 *                 type: string
 *                 example: francisco_nuevo@gmail.com
 *     responses:
 *       200:
 *         description: Usuario actualizado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Usuario actualizado exitosamente
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: ID inválido o error de validación en los datos
 *       404:
 *         description: El usuario con el ID especificado no existe
 */
route.put('/:id', updateUser);

/**
 * @swagger
 * /aoi/users/{id}:
 *   delete:
 *     summary: Eliminar un usuario por ID
 *     description: Borra permanentemente un registro de usuario de la base de datos
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID único del usuario en MongoDB
 *         example: 60d21b4667d0d8992e610c85
 *     responses:
 *       200:
 *         description: Usuario eliminado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Usuario eliminado exitosamente
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: ID de formato inválido o error en la consulta
 *       404:
 *         description: El usuario con el ID especificado no existe para ser eliminado
 */
route.delete('/:id', deleteUser);

export default route;