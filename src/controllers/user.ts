import prisma from "../database/prismaClient";
import bcrypt from "bcrypt";    

//get all users
export const getAllUsersController = async () => {
    try {
        const users = await prisma.user.findMany({
            where: {
                deletedAt:null
            }
        })
        return {
            status: "success",
            data: users
        }
    } catch (error) {
        console.error("Error fetching users:", error);
        return {
            status: "error",
            message: "Failed to fetch users"
        }
    }
}

//get user by id
export const getUserByIdController = async (id: string) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id,
            },
        })
        if (!user) {
            return {
                status: "error",
                message: "User not found"
            }
        }
        if (user?.deletedAt){
            return {
                msg: "User has been deleted"
            }
        }
        return {
            status: "success",
            data: user
        }
    } catch (error) {
        console.error("Error fetching user:", error);
        return {
            status: "error",
            message: "Failed to get user"
        }
    }
}

//register
export const createUserController = async (options: {name: string; email: string; password: string}) => {
    try {
        const existingUser = await prisma.user.findUnique({
            where:{
                email: options.email
            }
        })
        if (existingUser){
            return{
                status: "error",
                message: "User already exists"
            }
        }
        const user = await prisma.user.create({
            data: {
                name: options.name,
                email: options.email,
                password: await bcrypt.hash(options.password,10)
            }
        })
        return {
            status: "success",
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            }
        }
    } catch (error) {
        console.error("Error creating user:", error);
        return {
            status: "error",
            message: "Failed to create user"
        }
    }
}

//login user
export const loginUserController = async (options: {email: string; password: string}) => {
    try {
        const user = await prisma.user.findFirst({
            where: {
                email: options.email,
            }
        })

        if (!user) {
            return {
                status: "error",
                message: "Invalid email or password"
            }
        }
        if (user?.deletedAt){
            return {
                msg: "User has been deleted"
            }
        }

        //compere
        const isPasswordValid = await bcrypt.compare(options.password, user.password);
        if (!isPasswordValid) {
            return {
                status: "error",
                message: "Invalid email or password"
            }
        }

        return {
            status: "success",
            data: user
        }
    } catch (error) {
        console.error("Error logging in user:", error);
        return {
            status: "error",
            message: "Failed to login user"
        }
    }
}

//update user
export const updateUserController = async (id: string, options: {name: string; email: string; password: string}) => {
    try {
        const user = await prisma.user.update({
            where: {
                id
            },
            data: {
                name: options.name,
                email: options.email,
                password: options.password
            }
        })
        if (!user) {
            return {
                status: "error",
                message: "User not found"
            }
        }
        if (user?.deletedAt){
            return {
                msg: "User has been deleted"
            }
        }
        return {
            status: "success",
            data: user
        }
    } catch (error) {
        console.error("Error updating user:", error);
        return {
            status: "error",
            message: "Failed to update user"
        }
    }
}

//delete user
export const deleteUserController = async (id: string) => {
    try {
        const user = await prisma.user.update({
            where: {
                id
            },
            data: {
                deletedAt: new Date()
            }
        })
        if (!user) {
            return {
                status: "error",
                message: "User not found"
            }
        }
        if (user?.deletedAt){
            return {
                msg: "User has been deleted"
            }
        }
        return {
            status: "success",
            data: user
        }
    } catch (error) {
        console.error("Error deleting user:", error);
        return {
            status: "error",
            message: "Failed to delete user"
        }
    }
}