-- Paste this in Neon SQL terminal/editor

CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Connectivity check
SELECT version();

-- Quick checks
SELECT COUNT(*) AS total_users FROM users;

SELECT id, email, created_at
FROM users
ORDER BY id DESC
LIMIT 100;
