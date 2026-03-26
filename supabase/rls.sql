-- הרצה אחרי schema.sql: מאפשר גישה עם מפתח anon מהאפליקציה (החמרו עם auth בפרודקשן)
ALTER TABLE cohorts ENABLE ROW LEVEL SECURITY;
ALTER TABLE mentors ENABLE ROW LEVEL SECURITY;
ALTER TABLE mentees ENABLE ROW LEVEL SECURITY;
ALTER TABLE monthly_updates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "cohorts_all" ON cohorts FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "mentors_all" ON mentors FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "mentees_all" ON mentees FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "monthly_updates_all" ON monthly_updates FOR ALL USING (true) WITH CHECK (true);
