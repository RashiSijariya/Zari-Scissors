CREATE TABLE IF NOT EXISTS faq_items (
    id VARCHAR(16) PRIMARY KEY,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    keywords TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS lead_records (
    id SERIAL PRIMARY KEY,
    caller_name VARCHAR(120) NOT NULL,
    caller_phone VARCHAR(25) NOT NULL,
    requested_service VARCHAR(120) NOT NULL,
    preferred_slot VARCHAR(80),
    consent_given BOOLEAN NOT NULL DEFAULT FALSE,
    status VARCHAR(20) NOT NULL DEFAULT 'NEW',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS unanswered_logs (
    id SERIAL PRIMARY KEY,
    user_query TEXT NOT NULL,
    logged_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
