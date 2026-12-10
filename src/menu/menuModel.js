import db from '../db.js';

export const getAllCategories = async () => {
    const [rows] = await db.query(
        'SELECT id,name,description FROM categories ORDER BY id ASC');
    return rows;
};

export const createCategory = async ({name, description}) => {
    const [result] = await db.query(
        'INSERT INTO categories (name, description) VALUES (?, ?)', [name, description]);
    return result.insertId;
};

export const getAllMenuItems = async () => {
    const sql = `
    SELECT m.id, m.category_id,
    c.name AS category_name,
    m.name, m.description, m.price, m.is_available
    FROM menu_items m
    LEFT JOIN categories c ON m.category_id=c.id
    ORDER BY m.id ASC`;
    const [rows]=await db.query(sql);
    return rows;
};

export const createMenuItem = async ({category_id, name, description, price, is_available}) => {
    const [result] = await db.query(
        'INSERT INTO menu_items (category_id, name, description, price, is_available) VALUES (?, ?, ?, ?, ?)',
        [category_id, name, description, price, is_available]);
    return result.insertId;
};