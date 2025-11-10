import db from "#db/client";

export async function getAllFilesWithFolder() {
  const sql = `
    SELECT
      files.*,
      folders.name AS folder_name
    FROM files
    JOIN folders ON files.folder_id = folders.id
  `;
  const { rows } = await db.query(sql);
  return rows;
}

export async function getAllFolders() {
  const { rows } = await db.query("SELECT * FROM folders");
  return rows;
}

export async function getFolderById(id) {
  const { rows } = await db.query("SELECT * FROM folders WHERE id = $1", [id]);
  return rows[0];
}

export async function getFilesByFolderId(id) {
  const { rows } = await db.query(
    "SELECT * FROM files WHERE folder_id = $1",
    [id],
  );
  return rows;
}

export async function createFileInFolder(folderId, { name, size }) {
  const {
    rows: [file],
  } = await db.query(
    `
    INSERT INTO files (name, size, folder_id)
    VALUES ($1, $2, $3)
    RETURNING *
    `,
    [name, size, folderId],
  );
  return file;
}
