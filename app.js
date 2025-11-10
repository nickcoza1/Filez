import express from "express";
import {
  getAllFilesWithFolder,
  getAllFolders,
  getFolderById,
  getFilesByFolderId,
  createFileInFolder,
} from "./db/queries.js";

const app = express();

app.use(express.json());

app.get("/files", async (req, res, next) => {
  try {
    const files = await getAllFilesWithFolder();
    res.json(files);
  } catch (err) {
    next(err);
  }
});

app.get("/folders", async (req, res, next) => {
  try {
    const folders = await getAllFolders();
    res.json(folders);
  } catch (err) {
    next(err);
  }
});

app.get("/folders/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const folder = await getFolderById(id);

    if (!folder) {
      return res.status(404).json({ error: "Folder not found" });
    }

    const files = await getFilesByFolderId(id);
    res.json({ ...folder, files });
  } catch (err) {
    next(err);
  }
});

app.post("/folders/:id/files", async (req, res, next) => {
  try {
    const folderId = Number(req.params.id);

    const folder = await getFolderById(folderId);
    if (!folder) {
      return res.status(404).json({ error: "Folder not found" });
    }

    const { name, size } = req.body || {};
    if (!name || typeof size !== "number") {
      return res.status(400).json({ error: "name and size are required" });
    }

    const file = await createFileInFolder(folderId, { name, size });
    res.status(201).json(file);
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal Server Error" });
});

export default app;
