import db from "#db/client";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  await db.query("TRUNCATE files RESTART IDENTITY CASCADE;");
  await db.query("TRUNCATE folders RESTART IDENTITY CASCADE;");

  const folderNames = ["Projects", "Pictures", "Downloads"];
  const folderIds = [];

  for (const name of folderNames) {
    const {
      rows: [folder],
    } = await db.query(
      `INSERT INTO folders (name) VALUES ($1) RETURNING *`,
      [name],
    );
    folderIds.push(folder.id);
  }

  for (const folderId of folderIds) {
    const files = [
      { name: "file-1.txt", size: 1000 },
      { name: "file-2.txt", size: 2000 },
      { name: "file-3.txt", size: 3000 },
      { name: "file-4.txt", size: 4000 },
      { name: "file-5.txt", size: 5000 },
    ];

    for (const file of files) {
      await db.query(
        `
        INSERT INTO files (name, size, folder_id)
        VALUES ($1, $2, $3)
        `,
        [file.name, file.size, folderId],
      );
    }
  }
}
