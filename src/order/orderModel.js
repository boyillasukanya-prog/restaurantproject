import db from '../db.js';

export const getAllOrdersWithDetails = async () => {
    const ordersSql = `
        SELECT 
            o.id AS order_id,
            o.user_id,
            u.name AS customer_name,
            u.email AS customer_email,
            o.table_id,
            COALESCE(t.table_number, 'Takeaway') AS table_number,
            o.total_amount,
            o.status,
            o.created_at
        FROM orders o
        INNER JOIN users u ON o.user_id = u.id
        LEFT JOIN dining_tables t ON o.table_id = t.id
        ORDER BY o.id ASC
    `;

    const itemsSql = `
        SELECT 
            oi.id AS order_item_id,
            oi.order_id,
            oi.menu_item_id,
            m.name AS item_name,
            oi.quantity,
            oi.price,
            (oi.quantity * oi.price) AS subtotal
        FROM order_items oi
        INNER JOIN menu_items m ON oi.menu_item_id = m.id
        ORDER BY oi.id ASC
    `;

    const [orders] = await db.query(ordersSql);
    const [items] = await db.query(itemsSql);

    return orders.map(order => ({
        ...order,
        items: items.filter(item => item.order_id === order.order_id)
    }));
};

export const getOrderById = async (orderId) => {
    const orderSql = `
        SELECT 
            o.id AS order_id,
            o.user_id,
            u.name AS customer_name,
            u.email AS customer_email,
            o.table_id,
            COALESCE(t.table_number, 'Takeaway') AS table_number,
            o.total_amount,
            o.status,
            o.created_at
        FROM orders o
        INNER JOIN users u ON o.user_id = u.id
        LEFT JOIN dining_tables t ON o.table_id = t.id
        WHERE o.id = ?
    `;

    const itemsSql = `
        SELECT 
            oi.id AS order_item_id,
            oi.menu_item_id,
            m.name AS item_name,
            oi.quantity,
            oi.price,
            (oi.quantity * oi.price) AS subtotal
        FROM order_items oi
        INNER JOIN menu_items m ON oi.menu_item_id = m.id
        WHERE oi.order_id = ?
    `;

    const [orders] = await db.query(orderSql, [orderId]);
    if (orders.length === 0) return null;

    const [items] = await db.query(itemsSql, [orderId]);
    return { ...orders[0], items };
};

export const createOrderTransaction = async ({ user_id, table_id, items, status }) => {
    const conn = await db.getConnection();
    try {
        await conn.beginTransaction();

       let totalAmount = 0;
       const orderItems=[];

       for (const{menu_item_id, quantity} of items){
        const qty=Number(quantity);
        if(!menu_item_id || !Number.isInteger(qty) || qty <= 0){
            throw Object.assign(new Error('Invalid menu_item_id or quantity'), {status:400});
        }

    const [rows] = await conn.query(
                'SELECT price, is_available FROM menu_items WHERE id = ?',
                [menu_item_id]
            );
            if (!rows.length || !rows[0].is_available) {
                throw Object.assign(new Error(`Menu item ${menu_item_id} unavailable`), { statusCode: 400 });
            }

            const price = Number(rows[0].price);
            totalAmount += price * qty;
            orderItems.push([menu_item_id, qty, price]);
        }

        const [orderRes] = await conn.query(
            'INSERT INTO orders (user_id, table_id, total_amount, status) VALUES (?, ?, ?, ?)',
            [user_id, table_id || null, Number(totalAmount.toFixed(2)), status]
        );

        for (const [menuItemId, qty, price] of orderItems) {
            await conn.query(
                'INSERT INTO order_items (order_id, menu_item_id, quantity, price) VALUES (?, ?, ?, ?)',
                [orderRes.insertId, menuItemId, qty, price]
            );
        }

        if (table_id) {
            await conn.query('UPDATE dining_tables SET status = ? WHERE id = ?', ['occupied', table_id]);
        }

        await conn.commit();
        return {
            order_id: orderRes.insertId,
            user_id,
            table_id: table_id || null,
            total_amount: Number(totalAmount.toFixed(2)),
            status,
            items
        };
    } catch (err) {
        await conn.rollback();
        throw err;
    } finally {
        conn.release();
    }
};