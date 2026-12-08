import { db } from "../database/db";
import fs from "fs";

export const saveDocumentMetadata = (
  originalName: string,
  storedName: string,
  filePath: string,
  fileType: string,
  sizeBytes: number,
  uploadedBy: number,
) => {
  const result = db
    .prepare(
      `
      INSERT INTO documents
      (original_name, stored_name, file_path, file_type, size_bytes, uploaded_by)
      VALUES (?,?,?,?,?,?)
    `,
    )
    .run(originalName, storedName, filePath, fileType, sizeBytes, uploadedBy);

  return result.lastInsertRowid;
};

export const listDocuments = () => {
  return db
    .prepare(
      `
      SELECT
        documents.id,
        documents.original_name,
        documents.file_type,
        documents.size_bytes,
        documents.status,
        documents.created_at,
        users.name AS uploaded_by_name
      FROM documents
      JOIN users ON users.id = documents.uploaded_by
      ORDER BY documents.created_at DESC
    `,
    )
    .all();
};

export const getDocumentById = (id: number) => {
  return db.prepare("SELECT * FROM documents WHERE id = ?").get(id) as any;
};

export const deleteDocument = (id: number) => {
  const doc = getDocumentById(id);

  if (!doc) {
    throw new Error("Document not found");
  }

  // remove the physical file first
  if (fs.existsSync(doc.file_path)) {
    fs.unlinkSync(doc.file_path);
  }

  db.prepare("DELETE FROM documents WHERE id = ?").run(id);

  return true;
};
