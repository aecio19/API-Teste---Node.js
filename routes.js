import { Router } from 'express'
import { getUsers, createUser, deleteUser, updateUser, patchUser } from './controller/UserController.js'

const routes = Router();

routes.get('/users', getUsers)
routes.post('/users', createUser)
routes.delete('/users/:id', deleteUser)
routes.put('/users/:id', updateUser)
routes.patch('/users/:id', patchUser)

export default routes