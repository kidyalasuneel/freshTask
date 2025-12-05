-- CreateTable
CREATE TABLE "user_Task" (
    "id" SERIAL NOT NULL,
    "task_name" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "qualification" TEXT NOT NULL,

    CONSTRAINT "user_Task_pkey" PRIMARY KEY ("id")
);
