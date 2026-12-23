-- CreateTable
CREATE TABLE "popups" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(100) NOT NULL,
    "image_key" VARCHAR(255) NOT NULL,
    "image_width" INTEGER NOT NULL,
    "image_height" INTEGER NOT NULL,
    "width" INTEGER NOT NULL DEFAULT 400,
    "link_url" VARCHAR(500) NOT NULL DEFAULT '',
    "new_window" BOOLEAN NOT NULL DEFAULT false,
    "start_date" VARCHAR(10) NOT NULL,
    "end_date" VARCHAR(10) NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "popups_pkey" PRIMARY KEY ("id")
);
