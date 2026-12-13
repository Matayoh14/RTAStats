-- Who logged the match. Nullable on purpose: matches that existed before accounts have no owner,
-- and a deleted user's matches should stay in the global statistics rather than vanish.
ALTER TABLE matches ADD COLUMN owner_id varchar(255);

ALTER TABLE matches
    ADD CONSTRAINT fk_matches_owner
    FOREIGN KEY (owner_id) REFERENCES users (id) ON DELETE SET NULL;

-- "My matches" and the personal stats filter on this column
CREATE INDEX idx_matches_owner_id ON matches (owner_id);
