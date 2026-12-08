import multer from "multer";
import { randomUUID } from "crypto";
import fs from "fs";
import path from "path";

const storage = multer.diskStorage({
  destination(req, file, cb) {
    const now = new Date();

    const folder = path.join(
      "storage",

      "documents",

      now.getFullYear().toString(),

      (now.getMonth() + 1).toString(),
    );

    fs.mkdirSync(folder, { recursive: true });

    cb(null, folder);
  },

  filename(req, file, cb) {
    const ext = path.extname(file.originalname);

    cb(null, `${randomUUID()}${ext}`);
  },
});

export default multer({ storage });

const allowed = [
  "application/pdf",

  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

  "text/plain",

  "text/csv",

  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];
