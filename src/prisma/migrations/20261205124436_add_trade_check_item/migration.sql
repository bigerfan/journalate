-- AlterTable
ALTER TABLE "settings" ADD COLUMN     "checklist" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- CreateTable
CREATE TABLE "trade_check_items" (
    "id" UUID NOT NULL,
    "trade_id" UUID NOT NULL,
    "text" TEXT NOT NULL,
    "checked" BOOLEAN NOT NULL DEFAULT false,
    "custom" BOOLEAN NOT NULL DEFAULT false,
    "position" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "trade_check_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "trade_check_items_trade_id_position_key" ON "trade_check_items"("trade_id", "position");

-- AddForeignKey
ALTER TABLE "trade_check_items" ADD CONSTRAINT "trade_check_items_trade_id_fkey" FOREIGN KEY ("trade_id") REFERENCES "trades"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE trade_check_items
  ADD CONSTRAINT trade_check_items_text_len CHECK (char_length(text) BETWEEN 1 AND 120),
  ADD CONSTRAINT trade_check_items_position_nonneg CHECK (position >= 0);
ALTER TABLE settings
  ADD CONSTRAINT settings_checklist_max CHECK (cardinality(checklist) <= 20);