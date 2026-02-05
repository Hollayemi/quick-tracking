import type {Request, Response, NextFunction} from "express";
import { success } from "zod";

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
    console.error(err.stack || err.message);
    res.status(500).json({success: false, message: "Internal Server Error"});
}
