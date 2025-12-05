import {prisma} from "../config/prismaconfig";

export class TaskServices{
  public async createUserTaskdata(payload: any) {
    console.log("DATA", payload)

    return await prisma.tasktable.create({
      data: {
        title: payload.title,   // map the request field to schema field
        status: payload.status,
        designation: payload.designation,
        user_id: payload.user_id
      },
    });
  }
  public async getuserid(payload:any){
    const digit = payload.user_id

    const user =  await prisma.user_Task.findUnique({
      where: {id: digit}
    })
    if (user) {
      return true;
    }
    else{
      return false;
    }
  }

  public async getUserTasksonly(data: any){
    const idnum = data
    const result = await prisma.tasktable.findMany({
      where: {user_id: idnum,
      }
    })
    if (result){
      return result;
    }else{
      return result;
    }
  }


  public async getUserTasks(data: any,task_status: any){
    const obj = task_status;
    const idnum = data
    const result = await prisma.tasktable.findMany({
      where: {user_id: idnum,
        status: task_status
      }
    })
    if (result){
      return result;
    }else{
      return result;
    }
  }
  public async isexisting(payload: any){
    const result = await prisma.tasktable.findMany({
      where: {id: payload}
    })
    if (result){
      return result;
    }else{
      return result;
    }
  }


  public async updateStatus(payload: any,obj: any){
    const idnum = payload;
    console.log(idnum);
    
    const updated_task = await prisma.tasktable.update({
      where: {id: idnum},
      data: {
        status: obj
      }
    })
    if (updated_task){
      return [true, updated_task];
    }else{
      return [false, "Unable to Update"];
    }

  }
}