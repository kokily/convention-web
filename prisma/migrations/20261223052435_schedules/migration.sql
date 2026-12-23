-- CreateTable
CREATE TABLE "schedules" (
    "date" VARCHAR(10) NOT NULL,
    "content" TEXT NOT NULL,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "schedules_pkey" PRIMARY KEY ("date")
);
