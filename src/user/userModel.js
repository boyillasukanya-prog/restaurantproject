import db from '../db.js';

export const getAllUsers = async () => {

const [rows]=await db.query(
        'SELECT id,name,email,role,created_at FROM users ORDER BY id ASC');
    return rows;    
};

export const createUser= async ({name,email,role})=>{
    const [result]=await db.query(
        'INSERT INTO users (name,email,role) VALUES (?,?,?)',[name,email,role||'customer']);
    return result.insertedId;    
};