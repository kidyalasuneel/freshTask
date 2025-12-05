import {prisma} from "../config/prismaconfig";



export class UserServices{

  constructor() {
    this.createData = this.createData.bind(this);
    this.getuserData = this.getuserData.bind(this);
  }

  public async createData(payload: any) {
  console.log("DATA", payload)
  return await prisma.user_Task.create({
  data: {
    task_name: payload.task_name,   // map the request field to schema field
    status: payload.status,
    qualification: payload.qualification,
  },
  });

  }
  public async getuserData(payload:number){
  const result = await prisma.user_Task.findUnique({
  where: {id: payload}
  })
  if (result){
  return result;

  }
  return result;
  } 
}
// export async function getUserTasks(){
//   const taskdetails = await prisma.tasktable.findMany({

//   })
//   if (taskdetails){
//     return taskdetails;
//   }
//     return taskdetails;
// }