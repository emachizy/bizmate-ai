interface Chunk {
  text: string;
  index: number;
}

export const chunkText = (
  text: string,
  chunkSize = 500,
  overlap = 50,
): Chunk[] => {
  const words = text.split(/\s+/).filter(Boolean);
  const chunks: Chunk[] = [];

  let i = 0;
  let index = 0;

  while (i < words.length) {
    const chunkWords = words.slice(i, i + chunkSize);
    chunks.push({ text: chunkWords.join(" "), index });

    index++;
    i += chunkSize - overlap;
  }

  return chunks;
};
