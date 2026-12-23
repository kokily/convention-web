-- CreateTable
CREATE TABLE "page_views" (
    "id" SERIAL NOT NULL,
    "day" VARCHAR(10) NOT NULL,
    "path" VARCHAR(200) NOT NULL,
    "visitor" VARCHAR(16) NOT NULL,
    "device" VARCHAR(10) NOT NULL,
    "source" VARCHAR(100) NOT NULL DEFAULT '',
    "keyword" VARCHAR(100) NOT NULL DEFAULT '',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "page_views_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "page_views_day_idx" ON "page_views"("day");
