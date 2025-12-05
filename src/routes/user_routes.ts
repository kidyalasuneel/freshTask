import { Router } from "express";
import {Request,Response} from "express";
import {UserController} from "../controller/user_controller";


// import {createUser,getUserDetails} from "../controller/user_controller";
// import { createTask,getTaskres,updateTask } from "../controller/task_controller"; 
export class UserRoute{
    public path = "/users"
    public router = Router();
    public userControllers = new UserController()

    constructor () {
        this.routemethod();
    }
    public routemethod(){
        this.router.get("/",(req:Request,res:Response)=>{
            return res.send("Sucess......")})
        this.router.post("/post",this.userControllers.createUser);
        this.router.get("/getcallstatus/:id",this.userControllers.getUserDetails)
    }
}

