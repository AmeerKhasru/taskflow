import { eq } from "drizzle-orm";
import { db } from "../../db/index";
import { NewUser, users } from "../../db/schema/users";

export const findAllUsers = () => {
    return db.select().from(users);
}

export const findUserById = async (id: number) => {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
}
export const findUserByEmail = async (email: string) => {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
}

export const createUser = async (data : NewUser) => {
    const [user] = await db.insert(users).values(data).returning();
    if (!user) {
        throw new Error("Failed to create user");
    }
    return user;
}

export const updateUser = async (id: number, data: Partial<NewUser>) => {
    const [user] = await db.update(users).set(data).where(eq(users.id, id)).returning();
    if (!user) {
        throw new Error("Failed to update user");
    }
    return user;
}
export const deleteUser = async (id: number) => {
    const [user] = await db.delete(users).where(eq(users.id, id)).returning();
    if (!user) {
        throw new Error("Failed to delete user");
    }
    return user;
}