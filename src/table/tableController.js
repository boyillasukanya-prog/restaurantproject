import{getAllTables,createTable} from './tableModel.js';

export const fetchTables = async (req, res,next) => {
    try {
        const tables = await getAllTables();
        res.status(200).json({success: true, count: tables.length, data: tables});
    } catch (error) {
        next(error);
    }
};

export const addTable = async (req, res,next) => {
    try {
        const {table_number, capacity,status} = req.body;
        if (!table_number || !capacity) {
            return res.status(400).json({success: false, message: 'table_number and capacity are required'});
        }
        const id = await createTable({table_number, capacity,status});      
        res.status(201).json({success: true, message: 'DiningTable created successfully',id});
    } catch (error) {
        next(error);
    }
};