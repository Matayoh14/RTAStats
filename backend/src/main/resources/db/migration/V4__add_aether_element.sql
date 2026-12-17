ALTER TABLE heroes DROP CONSTRAINT heroes_element_check;

ALTER TABLE heroes ADD CONSTRAINT heroes_element_check
    CHECK (element IN ('FIRE', 'ICE', 'EARTH', 'LIGHT', 'DARK', 'AETHER'));