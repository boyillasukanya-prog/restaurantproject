import db from '../db.js';

export const getAllTables = async () => {
    const [rows] = await db.query(
        'SELECT id,table_number,capacity,status FROM dining_tables ORDER BY id ASC');
    return rows;
};

export const createTable = async ({table_number, capacity, status}) => {
    const [result] = await db.query(
        'INSERT INTO dining_tables (table_number, capacity, status) VALUES (?, ?, ?)',
        [table_number, capacity, status]);
    return result.insertId;
}   ;