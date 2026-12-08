import express from "express";
import cors from "cors";
import { authenticate } from "./middleware/auth.middleware.js";
import { authorize } from "./middleware/role.middleware.js";
import documentRoutes from "./documents/document.routes.js";
import path from "path/win32";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_, res) => {
  res.json({
    success: true,
    message: "BizMate API Running",
  });
});

app.use("/api/documents", documentRoutes);
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.get(
  "/api/admin",

  authenticate,

  authorize("admin"),

  (req, res) => {
    res.json({
      message: "Admin access granted",
    });
  },
);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
