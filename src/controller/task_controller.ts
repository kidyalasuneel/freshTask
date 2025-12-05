import { Request,Response } from "express";

import { createUserTaskdata,getuserid,getUserTasksonly,updateStatus,isexisting} from "../services/task_services";

export async function createTask(req: Request,res: Response){
    const data = req.body;
    if (!data.user_id){
        return res.status(422).json({message: "please add User_id parameter"});

    }
    if (typeof data.user_id === "string"){
        return res.status(422).json({message: "please user id should be int"});
    }
    if (typeof data.title !== "string" ){
        return res.status(422).json({message: "Request is not available"});
    }
    if (typeof data.user_id === "number"){

        const isExist = await getuserid(data)
        if (isExist){
            const result = await createUserTaskdata(data);
            console.log(data)
            return res.status(200).json({message: "User is created",data: result});
        }else{
        return res.status(422).json({message: "id is not avaialable in user_tasktable"});
    }
}
}
export async function getTaskres(req: Request,res: Response){
    const obj = req.body
    const data = Number(req.params.id);
    const result = await getUserTasksonly(data,obj);
    if (result){

        return res.status(200).json({message: "id details",data: result});
    }else{
        return res.status(422).json({message: "getting details id not found"});

    }
}
export async function updateTask(req: Request,res: Response){
    const obj = req.body
    const data = Number(req.params.id);
    try{
        const isexist = await isexisting(data)
        if (isexist){
            const r_data = await updateStatus(data,obj);
            const result = r_data[1]
            if (r_data[0]){
                return res.status(200).json({message: "Status updated details",data: result});
            }else{
                return res.status(422).json({message: result});
            }
        }else{
                return res.status(422).json({message: "Status update id not found"});
        }

    }
    catch(err){
            return res.status(422).json({message: "Somenthing went wrong!"});
        }
    }