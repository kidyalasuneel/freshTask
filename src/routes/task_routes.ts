import { Router } from "express";
import {Request,Response} from "express";
import {TaskController} from "../controller/task_controller";


// import {createUser,getUserDetails} from "../controller/user_controller";
// import { createTask,getTaskres,updateTask } from "../controller/task_controller"; 
export class TaskRoute{
    public path = "/tasks"
    public router = Router();
    public task_controllers = new TaskController(); 

    constructor () {
        this.routemethod();
    }
    public routemethod(){
        this.router.get("/",(req:Request,res:Response)=>{
            return res.send("Sucess......")})
        this.router.post("/new/task",this.task_controllers.createTask);
        this.router.get("/users_task/:id",this.task_controllers.getTaskres)
        this.router.put("/task_update/:id",this.task_controllers.updateTask)        
    }
}

