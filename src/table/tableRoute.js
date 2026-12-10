
import{Router} from "express";
import { fetchTables, addTable } from "./tableController.js";

const router = Router();

router.get('/', fetchTables);
router.post('/', addTable);

export default router;
