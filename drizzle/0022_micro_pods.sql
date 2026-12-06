-- The micro pods Focus, Pulse and Spark become bookable desks D-29, D-30 and
-- D-31 (lib/floorplan.ts `pods`), sold with every desk plan. A database seeded
-- before the tariff may still hold old, switched-off desks with these codes:
-- they are switched back on at the pods' positions. Otherwise they are added
-- to the desk zone. Neither touches any other resource.
INSERT INTO "resource" ("zone_id", "code", "kind", "capacity", "x", "y", "enabled")
SELECT z."zone_id", p."code", 'desk', 1, p."x", p."y", true
FROM (VALUES ('D-29', 1570, 673), ('D-30', 1570, 795), ('D-31', 1570, 917)) AS p("code", "x", "y")
CROSS JOIN (SELECT "zone_id" FROM "resource" WHERE "code" = 'D-01') AS z
ON CONFLICT ("code") DO UPDATE
SET "zone_id" = EXCLUDED."zone_id", "kind" = 'desk', "capacity" = 1, "x" = EXCLUDED."x", "y" = EXCLUDED."y", "enabled" = true;
