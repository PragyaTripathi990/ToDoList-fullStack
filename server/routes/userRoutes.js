import express from 'express'
import isVerified from '../middleware/isVerified.js'
import { createTask, updateTask, deleteTask, getTask } from '../controller/functions.js';
const userRoute = express.Router();
userRoute.post('/', isVerified, createTask);
userRoute.get('/', isVerified, getTask);
userRoute.put('/:id', isVerified, updateTask)
userRoute.delete('/:id', isVerified, deleteTask);

export default userRoute;