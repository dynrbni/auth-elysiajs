import { Context, Elysia } from "elysia";
import { jwtVerify } from "../middleware/jwtVerify";
import { getAllUsersController, getUserByIdController, createUserController, loginUserController, updateUserController, deleteUserController } from "../controllers/user"

const publicRoutes = new Elysia({
    prefix: "/users"
})
//get all users
.get('/', async () => getAllUsersController())
//get user by id
.get('/:id', async ({params}) => getUserByIdController(params.id))
//register user
.post('/register', async (ctx) => {
    const result = await createUserController(ctx.body as {name: string; email: string; password: string});
    if(result.status === "success" && result.data){
        const token = await (ctx as any).jwt.sign({
            id: result.data.id,
            email:result.data.email
        })
        return {
            result: result,
            token: token,
        }
    }
    return result;
})
//login user
.post('/login', async (ctx) => {
    const result = await loginUserController(ctx.body as {email: string; password: string});
    if(result.status === "success" && result.data){
        const token = await (ctx as any).jwt.sign({
            id: result.data.id,
            email:result.data.email
        })
        return {
            result: result,
            token: token,
        }
    }
    return result;
})

const protectedRoutes = new Elysia({
    prefix: "/users"
})
//handler jwtverify middleware
.onBeforeHandle(jwtVerify)
//update user
.put('/:id', async ({params, body}) => updateUserController(params.id, body as {name: string; email: string; password: string}))

//delete user
.delete('/:id', async ({params}) => deleteUserController(params.id))

const userRoutes = new Elysia()
.use(publicRoutes)
.use(protectedRoutes)

export default userRoutes;