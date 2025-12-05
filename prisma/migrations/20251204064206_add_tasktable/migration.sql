-- CreateTable
CREATE TABLE "tasktable" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "designation" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,

    CONSTRAINT "tasktable_pkey" PRIMARY KEY ("id")
);
