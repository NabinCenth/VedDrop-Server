import express from "express";
import cors from "cors";
import type { Request, Response } from "express";
import { fileURLToPath } from "node:url";
import "dotenv/config";
import { uploadRouter } from "./routes/upload.route.js";
import { complete } from "./routes/complete.route.js";
import { downloadRouter } from "./routes/download.route.js";
import ErrorHandler from "./errors/errorHandler.js";
import AppError from "./errors/AppError.js";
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
app.get("/health", (req: Request, res: Response) => {
if (req.method === "GET") {
  throw new AppError("Health check failed",200,'INVALID_HEALTH_CHECK');
}
})
app.use(ErrorHandler);
app.get("/", (_req: Request, res: Response) => {
  res.send(publicDirectory);
});
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
