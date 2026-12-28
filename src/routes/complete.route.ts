import { Router } from "express";
import AppError from "../errors/AppError.js";
import "dotenv/config";
import type { Request, Response } from "express";
import {pool } from "../config/db.config.js";
import {s3Client} from "../config/bucket.config.js";
import { HeadObjectCommand, S3ServiceException } from "@aws-sdk/client-s3";
export const complete = Router();
const bucket = s3Client;
complete.post("/complete",async (req: Request, res: Response)=>{
    const {uploadId,fileSize}=req.body;
    const result = await pool.query("SELECT storage_key FROM VedDrop WHERE file_id=$1", [uploadId])
    const storageKey = result.rows[0].storage_key;
   const command = new HeadObjectCommand({
    Bucket: process.env.B2_BUCKET_NAME as string,
    Key: storageKey
    
   });
    try {
     const response = await bucket.send(command);
     if(response.ContentLength==fileSize){
      await pool.query("UPDATE veddrop SET status='active' WHERE file_id=$1", [uploadId]);
      return res.status(200).json({message: "File is active"}); 
     }
     else{
        throw new AppError("File size mismatch",400,"FILE_SIZE_MISMATCH");
     }
    } catch (error) {
     if (error instanceof S3ServiceException && error.$metadata?.httpStatusCode === 404) {
      throw new AppError("File not found in storage",404,"FILE_NOT_FOUND");
     } else {
      throw new AppError("Unable to verify file",500,"UNABLE_TO_VERIFY_FILE");
     }
    }


})