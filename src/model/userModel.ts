const db = require('../config/db_config')

export interface User {
    id?: number,
    name: string,
    email: string
}

// Create or Add
const createUser = async(user: User) => {
    const [result] = await db.execute(
        "INSERT INTO users (name, email) VALUES (?, ?)",
        [user.name, user.email]
    );
    return result
};

// Read
const getAllUsers = async() => {
    const [rows] = await db.execute("SELECT * FROM users");
    return rows;
};

// Get Sinlge User
const getUser = async (id: number) => {
    const [rows]: any = await db.execute(
        "SELECT * FROM users WHERE id=?",
        [id]
    ) 
    return rows;
}

// Update User
const updateUser = async(id: number, user: User) => {
    const [result] = await db.execute(
        "UPDATE users SET name=?, email=? WHERE id=?", 
        [user.name, user.email, id]
    );
    return result;
}

// Delete
const deleteUser = async(id: number) => {
    const [result] = await db.execute("DELETE FROM users WHERE id = ?", [id]);
    return result;
};

module.exports = {createUser, getAllUsers, getUser, updateUser, deleteUser};