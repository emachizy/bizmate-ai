import { useEffect, useState } from "react";
import {
  uploadDocumentRequest,
  getDocumentsRequest,
  deleteDocumentRequest,
} from "../services/documentService";
import { useAuthStore } from "../store/authStore";

interface Doc {
  id: number;
  original_name: string;
  file_type: string;
  size_bytes: number;
  status: string;
  uploaded_by_name: string;
}

export default function Documents() {
  const [docs, setDocs] = useState<Doc[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const user = useAuthStore((state) => state.user);

  const canUpload = user?.role === "admin" || user?.role === "manager";
  const canDelete = user?.role === "admin";

  const fetchDocs = async () => {
    const res = await getDocumentsRequest();
    setDocs(res.documents);
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);

    try {
      await uploadDocumentRequest(file);
      setFile(null);
      await fetchDocs();
    } catch {
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this document?")) return;

    await deleteDocumentRequest(id);
    await fetchDocs();
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Documents</h1>

      {canUpload && (
        <div className="mb-6 flex gap-3">
          <input
            type="file"
            accept=".pdf,.docx"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
          <button
            onClick={handleUpload}
            disabled={!file || uploading}
            className="bg-black text-white px-4 py-2 rounded"
          >
            {uploading ? "Uploading..." : "Upload"}
          </button>
        </div>
      )}

      <table className="w-full border">
        <thead>
          <tr className="text-left border-b">
            <th className="p-2">Name</th>
            <th className="p-2">Type</th>
            <th className="p-2">Size</th>
            <th className="p-2">Status</th>
            <th className="p-2">Uploaded By</th>
            {canDelete && <th className="p-2">Action</th>}
          </tr>
        </thead>
        <tbody>
          {docs.map((doc) => (
            <tr key={doc.id} className="border-b">
              <td className="p-2">{doc.original_name}</td>
              <td className="p-2">{doc.file_type}</td>
              <td className="p-2">{(doc.size_bytes / 1024).toFixed(1)} KB</td>
              <td className="p-2">{doc.status}</td>
              <td className="p-2">{doc.uploaded_by_name}</td>
              {canDelete && (
                <td className="p-2">
                  <button
                    onClick={() => handleDelete(doc.id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
