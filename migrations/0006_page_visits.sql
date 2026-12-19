-- migrations/0006_page_visits.sql
-- Daily visit totals per page. Holds counts only, nothing about the visitor.

CREATE TABLE page_visits (
  page TEXT NOT NULL,
  visit_date TEXT NOT NULL,
  new_visits INTEGER NOT NULL DEFAULT 0,
  return_visits INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (page, visit_date)
);
