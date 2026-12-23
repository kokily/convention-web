-- CreateTable
CREATE TABLE "banners" (
    "id" SERIAL NOT NULL,
    "image_key" VARCHAR(255) NOT NULL,
    "image_width" INTEGER NOT NULL,
    "image_height" INTEGER NOT NULL,
    "alt" VARCHAR(100) NOT NULL,
    "title" VARCHAR(60) NOT NULL DEFAULT '',
    "desc" VARCHAR(120) NOT NULL DEFAULT '',
    "link_url" VARCHAR(500) NOT NULL DEFAULT '',
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "banners_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "banners_sort_order_idx" ON "banners"("sort_order");
