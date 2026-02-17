import {Elysia} from "elysia";
import {getAllUsersController, getUserByIdController, createUserController, loginUserController, updateUserController, deleteUserController} from "../controllers/user"

const userRoutes = new Elysia({
    prefix: "/users"
})

.get('/', async () => getAllUsersController())
.get('/:id', async ({params}) => getUserByIdController(params.id))
.post('/', async ({body}) => createUserController(body as {name: string; email: string; password: string}))
.post('/login', async ({body}) => loginUserController(body as {name: string; email: string; password: string}))
.put('/:id', async ({params, body}) => updateUserController(params.id, body as {name: string; email: string; password: string}))
.delete('/:id', async ({params}) => deleteUserController(params.id))

export default userRoutes;