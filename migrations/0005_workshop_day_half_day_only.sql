-- migrations/0005_workshop_day_half_day_only.sql

ALTER TABLE workshop_days ADD COLUMN half_day_only INTEGER NOT NULL DEFAULT 0;
