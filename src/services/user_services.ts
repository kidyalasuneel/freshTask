import {prisma} from "../config/prismaconfig";


export async function createData(payload: any) {
  console.log("DATA", payload)
  return await prisma.user_Task.create({
    data: {
      task_name: payload.task_name,   // map the request field to schema field
      status: payload.status,
      qualification: payload.qualification,
    },
  });
  
}
export async function getuserData(payload:number){
  const result = await prisma.user_Task.findUnique({
    where: {id: payload}
  })
  if (result){
    return result;
  
  }
    return result;
}
// export async function getUserTasks(){
//   const taskdetails = await prisma.tasktable.findMany({

//   })
//   if (taskdetails){
//     return taskdetails;
//   }
//     return taskdetails;
// }