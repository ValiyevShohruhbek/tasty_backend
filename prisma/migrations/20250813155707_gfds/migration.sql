/*
  Warnings:

  - A unique constraint covering the columns `[food_id,user_id]` on the table `stars` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[email]` on the table `users` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "public"."stars_food_id_id_key";

-- DropIndex
DROP INDEX "public"."stars_food_id_key";

-- DropIndex
DROP INDEX "public"."stars_user_id_key";

-- CreateIndex
CREATE UNIQUE INDEX "stars_food_id_user_id_key" ON "public"."stars"("food_id", "user_id");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "public"."users"("email");

-- AddForeignKey
ALTER TABLE "public"."comments" ADD CONSTRAINT "comments_food_id_fkey" FOREIGN KEY ("food_id") REFERENCES "public"."foods"("id") ON DELETE CASCADE ON UPDATE CASCADE;
