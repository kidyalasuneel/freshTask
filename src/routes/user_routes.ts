import { Router } from "express";
import {createUser,getUserDetails} from "../controller/user_controller";
import { createTask,getTaskres,updateTask } from "../controller/task_controller"; 

const router = Router();

router.post("/users",createUser);
router.post("/new/task",createTask);
router.get("/users/:id",getUserDetails)
router.get("/users_task/:id",getTaskres)
router.put("/task_update/:id",updateTask)

export default router;
