import "dotenv/config";
import express from "express";
import {UserRoute} from "./routes/user_routes";
import {TaskRoute} from "./routes/task_routes";

const app = express();
app.use(express.json());
const userRoutess = new UserRoute();
const taskRoutes = new TaskRoute();
app.use(userRoutess.path,userRoutess.router);
app.use(taskRoutes.path,taskRoutes.router)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server has started successfully on port ${PORT}`);
  console.log(`Database URL configured: ${process.env.DATABASE_URL ? 'Yes' : 'No'}`);
});
