import fs from "fs";
import pdf from "pdf-parse";
import mammoth from "mammoth";

export const extractText = async (
  filePath: string,
  mimeType: string,
): Promise<string> => {
  if (mimeType === "application/pdf") {
    const buffer = fs.readFileSync(filePath);
    const data = await pdf(buffer);
    return data.text;
  }

  if (
    mimeType ===
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value;
  }

  throw new Error("Unsupported file type for text extraction");
};
