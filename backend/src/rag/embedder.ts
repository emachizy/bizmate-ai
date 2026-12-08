import { pipeline } from "@xenova/transformers";

let embedderInstance: any = null;

export const getEmbedder = async () => {
  if (!embedderInstance) {
    embedderInstance = await pipeline(
      "feature-extraction",
      "Xenova/all-MiniLM-L6-v2",
    );
  }
  return embedderInstance;
};

export const embedText = async (text: string): Promise<Float32Array> => {
  const embedder = await getEmbedder();
  const output = await embedder(text, { pooling: "mean", normalize: true });
  return new Float32Array(output.data);
};

export const embedBatch = async (texts: string[]): Promise<Float32Array[]> => {
  const embedder = await getEmbedder();
  const results: Float32Array[] = [];

  for (const text of texts) {
    const output = await embedder(text, { pooling: "mean", normalize: true });
    results.push(new Float32Array(output.data));
  }

  return results;
};
