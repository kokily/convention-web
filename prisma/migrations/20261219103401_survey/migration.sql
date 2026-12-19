-- CreateEnum
CREATE TYPE "SurveyType" AS ENUM ('WEDDING', 'BANQUET');

-- CreateTable
CREATE TABLE "survey_responses" (
    "id" SERIAL NOT NULL,
    "type" "SurveyType" NOT NULL,
    "answers" JSONB NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "survey_responses_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "survey_responses_type_id_idx" ON "survey_responses"("type", "id");
