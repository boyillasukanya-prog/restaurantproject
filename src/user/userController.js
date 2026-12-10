import {getAllUsers,createUser} from './userModel.js';

export const fetchUsers = async (req, res,next) => {
    try {
        const users = await getAllUsers();
        res.status(200).json({success: true, count: users.length, data: users});
    } catch (error) {
        next(error);
    }
};
export const addUser = async (req, res,next) => {
    try {       
        const {name,email,role} = req.body;
        if (!name || !email) {
            return res.status(400).json({success: false, message: 'Name and email are required'});
        }
        const id = await createUser({name,email,role});
        res.status(201).json({success: true, message: 'User created successfully', userId: id});
    } catch (error) {
        next(error);
    }
};  
