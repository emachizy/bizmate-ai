// import { ingestDocument } from "../rag/ingestionPipeline";

import { ingestDocument } from "../rag/ingestionPipeline.js";
import { saveDocumentMetadata } from "../services/document.service.js";
import { embedText } from "../rag/embedder.js";
import { searchSimilarChunks } from "../rag/vectorStore.js";

export const uploadDocument = (req: any, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const userId = req.user.userId;

    const docId = saveDocumentMetadata(
      req.file.originalname,
      req.file.filename,
      req.file.path,
      req.file.mimetype,
      req.file.size,
      userId,
    );

    res.status(201).json({ success: true, documentId: docId });

    // fire-and-forget — don't block the HTTP response on embedding
    ingestDocument(Number(docId), req.file.path, req.file.mimetype).catch(
      (err) => console.error(`Ingestion error for doc ${docId}:`, err),
    );
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const searchDocuments = async (req: Request, res: Response) => {
  try {
    const query = (req.query.q as string) || "";

    if (!query.trim()) {
      return res.status(400).json({
        success: false,
        message: "Query is required",
      });
    }

    const queryEmbedding = await embedText(query);
    const results = searchSimilarChunks(queryEmbedding, 5);

    res.json({ success: true, results });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};
