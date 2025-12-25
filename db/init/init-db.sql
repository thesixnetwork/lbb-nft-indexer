-- Create the indexer schema
CREATE SCHEMA IF NOT EXISTS indexer;
CREATE SCHEMA IF NOT EXISTS six_processor;

-- Grant usage on the schema (optional, adjust permissions as needed)
GRANT USAGE ON SCHEMA indexer TO postgres;
GRANT USAGE ON SCHEMA six_processor TO postgres;
GRANT ALL PRIVILEGES ON SCHEMA indexer TO postgres;
GRANT ALL PRIVILEGES ON SCHEMA six_processor TO postgres;
