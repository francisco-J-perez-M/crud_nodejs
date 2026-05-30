//routes\user.js
import express from 'express';
const route = express.Router();

import { 
    createUser, 
    getUsers, 
    getUserById, 
    updateUser, 
    deleteUser 
} from '../controllers/userController.js';

route.route('/')
    .post(createUser)
    .get(getUsers);

route.route('/:id')
    .get(getUserById)
    .put(updateUser)
    .delete(deleteUser);

export default route;