import {Request,Response} from "express";
import {UserServices} from "../services/user_services"
import {TaskServices} from "../services/task_services"

export class UserController{
    
    private userservice = new UserServices();
    private taskServices = new TaskServices();

    constructor() {
        this.createUser = this.createUser.bind(this);
        this.getUserDetails = this.getUserDetails.bind(this);
    }
    public async createUser(req: Request,res: Response){
        const data = req.body;
        if (typeof data.task_name !== "string" ){
            return res.status(500).json({message: "Request is not available"});
        }
        const result = await this.userservice.createData(data);
        console.log(result)

        return res.status(200).json({message: "User is created",data: result});
    }
    public async getUserDetails(req:Request,res:Response){
        const task_status = req.query.status;
        const users_id = Number(req.params.id);
        const user = await this.userservice.getuserData(users_id)
        var user_data = user

        const id = user["id"]
        console.log("Next RESULT", user["id"])
        console.log("query Bro:",req.query.status);
        
        if (user){
            if (users_id && task_status)
                if (task_status == "pending" || task_status == "completed"){
                    user_data.tasks =  await this.taskServices.getUserTasks(id,task_status);
                    return res.status(200).json({message: "User fetched details is",data: user_data});
                }else{
                    return res.status(500).json({message: "Status should be Pending or Completed"});

                }
        }else{
            return res.status(500).json({message: "User fetched details not found"});
        }
    }
}