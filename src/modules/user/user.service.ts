import * as userRepository  from "./user.repository";
import { NewUser } from "../../db/schema/users";

export const getAllUsers = () => {
    return userRepository.findAllUsers();
}

export const getUserById = (id: number) => {
    return userRepository.findUserById(id);
}

export const createUser = async (payload: NewUser) => {
    const existingUser = await userRepository.findUserByEmail(payload.email);
    if (existingUser) {
        return {ok: false as const, message: "User with this email already exists"};
    }
    const user = await userRepository.createUser(payload);
    return {ok: true as const, message: "User created successfully", data: user};
}