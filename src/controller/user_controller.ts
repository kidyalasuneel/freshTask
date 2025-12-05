import {Request,Response} from "express";
// import express from "express";
// const { Request, Response } = express;

import {createData,getuserData,} from "../services/user_services";
import {getUserTasks} from "../services/task_services"

export async function createUser(req: Request,res: Response){
    const data = req.body;
    if (typeof data.task_name !== "string" ){
        return res.status(500).json({message: "Request is not available"});
    }
    const result = await createData(data);
    console.log(result)

    return res.status(200).json({message: "User is created",data: result});
}
export async function getUserDetails(req:Request,res:Response){
    const task_status = req.query.status;
    const users_id = Number(req.params.id);
    const user = await getuserData(data)
    var user_data = user

    const id = user["id"]
    console.log("Next RESULT", user["id"])
    console.log("query Bro:",req.query.status);
    
    if (user){
        if (users_id && task_status)
            if (task_status == "pending" || task_status == "completed"){
                user_data.tasks =  await getUserTasks(id,task_status);
                return res.status(200).json({message: "User fetched details is",data: user_data});
            }else{
                return res.status(500).json({message: "Status should be Pending or Completed"});

            }
    }else{
        return res.status(500).json({message: "User fetched details not found"});
    }
}