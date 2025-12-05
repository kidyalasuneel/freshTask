import {prisma} from "../config/prismaconfig";

export async function createUserTaskdata(payload: any) {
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
export async function getuserid(payload:any){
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

export async function getUserTasksonly(data: any){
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


export async function getUserTasks(data: any,task_status: any){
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
export async function isexisting(payload: any){
  const result = await prisma.tasktable.findMany({
    where: {id: payload}
  })
  if (result){
    return result;
  }else{
    return result;
  }
}


export async function updateStatus(payload: any,obj: any){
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