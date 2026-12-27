import AppError from "./AppError.js";
import type { Request, Response,NextFunction } from "express";
export default function ErrorHandler(err:Error,req:Request,res:Response,_next:NextFunction){
if(err instanceof AppError){
    console.error(`Error: ${err.message}, Status Code: ${err.statusCode}`);
      res.status(err.statusCode).json({
        status:"error",
        message:err.message,
        code:err.code
    })
}
}