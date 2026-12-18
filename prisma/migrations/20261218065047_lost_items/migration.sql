-- CreateTable
CREATE TABLE "lost_items" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "place" VARCHAR(100) NOT NULL,
    "found_date" VARCHAR(10) NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "lost_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "lost_items_found_date_idx" ON "lost_items"("found_date");
