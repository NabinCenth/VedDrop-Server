import express from "express";
import cors from "cors";
import type { Request, Response } from "express";
import { fileURLToPath } from "node:url";
import "dotenv/config";
import { uploadRouter } from "./routes/upload.route.js";
import { complete } from "./routes/complete.route.js";
import { downloadRouter } from "./routes/download.route.js";
const app = express();
const port = process.env.PORT || 5000;
const publicDirectory = fileURLToPath(new URL("../Public/", import.meta.url));
app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      ...(process.env.FRONTEND_URL ? [process.env.FRONTEND_URL] : []),
    ],
  }),
);
app.use(express.static(publicDirectory));
app.use(uploadRouter);
app.use(complete);
app.use(downloadRouter);
app.get("/", (_req: Request, res: Response) => {
  res.send("Server is running");
});
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
