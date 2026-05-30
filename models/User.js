//models\User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'El nombre es obligatorio'],
            trim: true
        },
        email: {
            type: String,
            required: [true, 'El correo electrónico es obligatorio'],
            unique: true,
            trim: true,
            lowercase: true,
            match: [/.+\@.+\..+/, 'Por favor, ingresa un correo electrónico válido']
        }
    },
    {
        timestamps: true
    }
);

const User = mongoose.model('User', userSchema, 'User');

export default User;