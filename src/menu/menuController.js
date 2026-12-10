
import{
    getAllCategories,
    createCategory,
    getAllMenuItems,
    createMenuItem
} from './menuModel.js';

export const fetchCategories = async (req, res,next) => {
    try {
        const categories = await getAllCategories();
        res.status(200).json({success: true, count: categories.length, data: categories});
    } catch (error) {
        next(error);
    }   
};

export const addCategory = async (req, res,next) => { 
      try{
        const {name,description} = req.body;
        if(!name){
            return res.status(400).json({success: false, message: 'Category name is required'});
        }       
        const id = await createCategory({name,description});
        res.status(201).json({success: true, message: 'Category created successfully', categoryId: id});
    } catch (error) {       
        next(error);
    }       
      };
export const fetchMenu = async (req, res,next) => {
    try {
        const menu = await getAllMenuItems();
        res.status(200).json({success: true, count: menu.length, data: menu});
    } catch (error) {
        next(error);
    }
};

export const addMenuItem = async (req, res,next) => {
    try{
        const{name,price}=req.body;
        if(!name || !price){
            return res.status(400).json({success: false, message: 'Menu item name and price are required'});
        }   
        const id = await createMenuItem(req.body);
        res.status(201).json({success: true, message: 'Menu item created successfully', menuItemId: id});
    } catch (error) {
        next(error);
    }
};