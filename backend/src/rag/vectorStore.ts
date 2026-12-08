// import { db } from "../database/db";

import { db } from "../database/db.js";

db.exec(`
CREATE TABLE IF NOT EXISTS chunks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  document_id INTEGER NOT NULL,
  chunk_index INTEGER NOT NULL,
  chunk_text TEXT NOT NULL,
  embedding BLOB NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (document_id) REFERENCES documents(id)
);
`);

export const saveChunk = (
  documentId: number,
  chunkIndex: number,
  chunkText: string,
  embedding: Float32Array,
) => {
  const buffer = Buffer.from(embedding.buffer);

  db.prepare(
    `
    INSERT INTO chunks (document_id, chunk_index, chunk_text, embedding)
    VALUES (?, ?, ?, ?)
  `,
  ).run(documentId, chunkIndex, chunkText, buffer);
};

export const deleteChunksForDocument = (documentId: number) => {
  db.prepare("DELETE FROM chunks WHERE document_id = ?").run(documentId);
};

const getAllChunks = () => {
  return db
    .prepare(
      `
      SELECT chunks.document_id, chunks.chunk_text, chunks.embedding,
             documents.original_name
      FROM chunks
      JOIN documents ON documents.id = chunks.document_id
    `,
    )
    .all() as any[];
};

const cosineSimilarity = (a: Float32Array, b: Float32Array): number => {
  let dot = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
  }
  return dot; // vectors are pre-normalized, so dot product = cosine similarity
};

export const searchSimilarChunks = (queryEmbedding: Float32Array, topK = 5) => {
  const rows = getAllChunks();

  const scored = rows.map((row) => {
    const storedEmbedding = new Float32Array(
      row.embedding.buffer,
      row.embedding.byteOffset,
      row.embedding.length / 4,
    );

    return {
      documentId: row.document_id,
      documentName: row.original_name,
      chunkText: row.chunk_text,
      score: cosineSimilarity(queryEmbedding, storedEmbedding),
    };
  });

  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, topK);
};
