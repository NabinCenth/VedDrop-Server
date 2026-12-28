import { Router } from "express";
import type { Request, Response } from "express";
import {pool} from "../config/db.config.js";
import { PutUrl } from "../storage/upload.bucket.js";
import { VerifyUplMeta } from "../utils/middleware/checkUplMeta.js";
import { generatePin,generateStorageKey } from "../utils/PinGenerator.js";
import AppError from "../errors/AppError.js";
export const uploadRouter = Router();

uploadRouter.post("/init", VerifyUplMeta, async (req: Request, res: Response) => {
  const fileId=generateStorageKey();//STorage Key for the bucket and File ID for the database
  console.log("Received upload initiation request");
  const {fileName, fileType, fileSize} = req.body;
  const uploadUrl= await PutUrl(fileType,fileName,fileSize,fileId);
  // const uploadUrl="www.googlecom"
   const pin = generatePin();
   const data = {
    "upload-url": uploadUrl,
    "X-File-Name": fileName ?? "unknown",
    "Content-Type": fileType?? "application/octet-stream",
    "Content-Length": fileSize ?? "0",
    uploadId: fileId,
    pin: pin
  };
 
try{
   const result = await pool.query(
    "INSERT INTO VedDrop (storage_key, file_name, file_type, file_size,pin_hash) VALUES ($1, $2, $3, $4,$5)   RETURNING file_id",
    [fileId, data["X-File-Name"], data["Content-Type"], data["Content-Length"], data["pin"]],
  );
  const uploadId = result.rows[0].file_id;
  data.uploadId = uploadId;

  res.status(200).json(data);

}
 catch (error) {
throw new AppError("Failed to initiate upload",500,"UPLOAD_INITIATION_FAILED");
 }
});