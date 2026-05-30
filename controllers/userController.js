//controllers\userController.js
import User from "../models/User.js";

// @desc    Crear un nuevo usuario
// @route   POST /api/users
// @access  Public
export const createUser = async (req, res) => {
    try {
        const { name, email } = req.body;
        const user = await User.create({ name, email });
        res.status(201).json({
            success: true,
            message: 'usuario creado',
            data: user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Obtener todos los usuarios
// @route   GET /api/users
// @access  Public
export const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Obtener un solo usuario por ID
// @route   GET /api/users/:id
// @access  Public
export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado'
            });
        }
        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'ID inválido o error en la consulta'
        });
    }
};

// @desc    Actualizar un usuario por ID
// @route   PUT /api/users/:id
// @access  Public
export const updateUser = async (req, res) => {
    try {
        const { name, email } = req.body;
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { name, email },
            { new: true, runValidators: true }
        );
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado para actualizar'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Usuario actualizado exitosamente',
            data: user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Eliminar un usuario por ID
// @route   DELETE /api/users/:id
// @access  Public
export const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado para eliminar'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Usuario eliminado exitosamente',
            data: user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'ID inválido o error en la consulta'
        });
    }
};