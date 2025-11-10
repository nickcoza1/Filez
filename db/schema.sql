CREATE TABLE IF NOT EXISTS folders (
  id   SERIAL PRIMARY KEY,
  name TEXT UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS files (
  id        SERIAL PRIMARY KEY,
  name      TEXT NOT NULL,
  size      INTEGER NOT NULL,
  folder_id INTEGER NOT NULL REFERENCES folders(id) ON DELETE CASCADE,
  CONSTRAINT unique_file_name_per_folder UNIQUE (name, folder_id)
);
