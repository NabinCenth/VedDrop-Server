export default class AppError extends Error {
  statusCode: number;
  code: string;
  isOperational: boolean = true;
  constructor(
    message: string = "Internal Server Error",
    statusCode: number = 500,
    code: string = "INTERNAL_SERVER_ERROR"
  ) {
    super(message);
    this.statusCode = statusCode||500;
    this.code = code||"INTERNAL_SERVER_ERROR";
    this.isOperational = true;
  
  }
}