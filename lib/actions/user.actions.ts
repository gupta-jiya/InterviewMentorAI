"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "../../config/database";
import { users } from "../../config/database/schema";

// CREATE
export async function createUser(user: CreateUserParams) {
  try {
    const newUser = await db.insert(users).values(user).returning();
    return newUser[0]; // Assuming the returning clause returns an array
  } catch (error) {
    console.error("Error creating user:", error);
    // Don't throw error, just return null to indicate failure
    return null;
  }
}

// READ
export async function getUserById(userId: string) {
  try {
    const user = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);
    if (user.length === 0) {
      console.log("User not found:", userId);
      return null;
    }
    return user[0];
  } catch (error) {
    console.error("Error getting user by ID:", error);
    return null;
  }
}

// GET OR CREATE USER
export async function getOrCreateUser(userId: string, email: string) {
  try {
    // First try to get the existing user
    const existingUser = await getUserById(userId);
    if (existingUser) {
      console.log("User found:", existingUser);
      return existingUser;
    }

    const newUser = await createUser({ id: userId, email });

    if (newUser) {
      console.log("New user created successfully:", newUser);
      return newUser;
    } else {
      console.error("Failed to create user");
      return null;
    }
  } catch (error) {
    console.error("Error in getOrCreateUser:", error);
    return null;
  }
}

// UPDATE
export async function updateUser(userId: string, user: UpdateUserParams) {
  try {
    user.updatedAt = new Date(); // Ensure updatedAt is set to current date/time
    const updatedUser = await db
      .update(users)
      .set(user)
      .where(eq(users.id, userId))
      .returning();
    if (updatedUser.length === 0) {
      console.error("User update failed - no user found");
      return null;
    }
    return updatedUser[0];
  } catch (error) {
    console.error("Error updating user:", error);
    return null;
  }
}

// DELETE
export async function deleteUser(userId: string) {
  try {
    const deletedUser = await db
      .delete(users)
      .where(eq(users.id, userId))
      .returning();
    if (deletedUser.length === 0) {
      console.error("User not found for deletion");
      return null;
    }
    revalidatePath("/");
    return deletedUser[0];
  } catch (error) {
    console.error("Error deleting user:", error);
    return null;
  }
}
