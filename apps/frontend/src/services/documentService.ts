import { api } from "../lib/api";

export const uploadDocumentRequest = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/api/documents/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data;
};

export const getDocumentsRequest = async () => {
  const response = await api.get("/api/documents");
  return response.data;
};

export const deleteDocumentRequest = async (id: number) => {
  const response = await api.delete(`/api/documents/${id}`);
  return response.data;
};
