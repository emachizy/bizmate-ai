import { Router } from "express";
// import { upload } from "../middleware/upload.middleware";
// import { authenticate } from "../middleware/auth.middleware";
// import { authorize } from "../middleware/role.middleware";
import {
  uploadDocument,
  getDocuments,
  removeDocument,
} from "../controllers/document.controller.js";
import { upload } from "../middleware/upload.middleware.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";

const router = Router();

// Admin + Manager can upload
router.post(
  "/upload",
  authenticate,
  authorize("admin", "manager"),
  upload.single("file"),
  uploadDocument,
);

// Everyone (logged in) can view the list
router.get("/", authenticate, getDocuments);

// Only Admin can delete
router.delete("/:id", authenticate, authorize("admin"), removeDocument);

export default router;
