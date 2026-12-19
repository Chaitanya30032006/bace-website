-- CreateTable
CREATE TABLE IF NOT EXISTS "birthday_email_logs" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "year" INTEGER NOT NULL,
    "quote" TEXT,
    "sent_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "birthday_email_logs_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "birthday_email_logs_user_id_year_key" ON "birthday_email_logs"("user_id", "year");
CREATE INDEX IF NOT EXISTS "birthday_email_logs_year_idx" ON "birthday_email_logs"("year");

ALTER TABLE "birthday_email_logs" DROP CONSTRAINT IF EXISTS "birthday_email_logs_user_id_fkey";
ALTER TABLE "birthday_email_logs" ADD CONSTRAINT "birthday_email_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
