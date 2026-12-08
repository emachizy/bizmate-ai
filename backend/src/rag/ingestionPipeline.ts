// import { extractText } from "./textExtractor";
import { chunkText } from "./chunker";
import { embedBatch } from "./embedder";
import { saveChunk, deleteChunksForDocument } from "./vectorStore";
import { db } from "../database/db";
import { extractText } from "./textExtractor.js";

const updateStatus = (documentId: number, status: string) => {
  db.prepare("UPDATE documents SET status = ? WHERE id = ?").run(
    status,
    documentId,
  );
};

export const ingestDocument = async (
  documentId: number,
  filePath: string,
  mimeType: string,
) => {
  try {
    updateStatus(documentId, "processing");

    const rawText = await extractText(filePath, mimeType);

    if (!rawText || rawText.trim().length === 0) {
      throw new Error("No extractable text found in document");
    }

    const chunks = chunkText(rawText, 500, 50);

    deleteChunksForDocument(documentId); // safe to re-run ingestion

    const embeddings = await embedBatch(chunks.map((c) => c.text));

    chunks.forEach((chunk, i) => {
      saveChunk(documentId, chunk.index, chunk.text, embeddings[i]);
    });

    updateStatus(documentId, "indexed");
  } catch (err) {
    console.error("Ingestion failed:", err);
    updateStatus(documentId, "failed");
    throw err;
  }
};
