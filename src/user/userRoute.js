
import{Router} from "express";
import { fetchUsers, addUser } from "./userController.js";

const router = Router();    

router.get('/', fetchUsers);
router.post('/', addUser);

export default router;