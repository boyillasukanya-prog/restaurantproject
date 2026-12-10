
import{Router} from "express";
import { fetchCategories, addCategory, fetchMenu, addMenuItem } from "./menuController.js";

const router = Router();

router.get('/categories', fetchCategories);
router.post('/categories', addCategory);
router.get('/items', fetchMenu);
router.post('/items', addMenuItem);

export default router;